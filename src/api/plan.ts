import type { PlanFormData, BackendReport } from '@/types/plan'
import type { ReportState, StreamEvent } from '@/types/plan'
import { mapBackendReportToReportState } from '@/lib/mapBackendReport'

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'
const PLAN_ENDPOINT = `${API_BASE}/api/v1/plan`

/** Fetch plan as single JSON (backend returns application/json). */
export async function fetchPlanReport(
  formData: PlanFormData
): Promise<BackendReport> {
  const res = await fetch(PLAN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })
  if (!res.ok) {
    throw new Error(`Plan request failed: ${res.status}`)
  }
  const data = (await res.json()) as BackendReport
  return data
}

/** Map backend report to ReportState for existing section components. */
export { mapBackendReportToReportState }

export async function streamPlan(
  formData: PlanFormData,
  onEvent: (event: StreamEvent) => void
): Promise<void> {
  const res = await fetch(PLAN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })

  if (!res.ok) {
    throw new Error(`Plan request failed: ${res.status}`)
  }

  const reader = res.body?.getReader()
  if (!reader) {
    throw new Error('No response body')
  }

  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''
    for (const line of lines) {
      const trimmed = line.trim()
      if (trimmed.startsWith('data: ')) {
        const json = trimmed.slice(6)
        if (json === '[DONE]' || json === '') continue
        try {
          const event = JSON.parse(json) as StreamEvent
          onEvent(event)
        } catch {
          // ignore malformed chunks
        }
      }
    }
  }
  if (buffer.trim().startsWith('data: ')) {
    const json = buffer.trim().slice(6)
    try {
      const event = JSON.parse(json) as StreamEvent
      onEvent(event)
    } catch {
      // ignore
    }
  }
}

export function createInitialReportState(): ReportState {
  return {
    flights: null,
    accommodation: null,
    transport: null,
    itinerary: null,
    total_cost: null,
    sources: [],
    currentStep: null,
  }
}

export function applyStreamEvent(state: ReportState, event: StreamEvent): ReportState {
  const next = { ...state }
  switch (event.type) {
    case 'step':
      next.currentStep = typeof event.data === 'string' ? event.data : null
      break
    case 'flights':
      next.flights = (event.data as ReportState['flights']) ?? null
      break
    case 'accommodation':
      next.accommodation = (event.data as ReportState['accommodation']) ?? null
      break
    case 'transport':
      next.transport = (event.data as ReportState['transport']) ?? null
      break
    case 'itinerary':
      next.itinerary = (event.data as ReportState['itinerary']) ?? null
      break
    case 'total_cost':
      next.total_cost = (event.data as ReportState['total_cost']) ?? null
      break
    case 'sources':
      next.sources = (event.data as ReportState['sources']) ?? []
      break
    default:
      break
  }
  return next
}
