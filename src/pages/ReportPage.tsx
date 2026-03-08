import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import type { PlanFormData, BackendReport } from '@/types/plan'
import { fetchPlanReport } from '@/api/plan'
import { StreamingPlaceholder } from '@/components/report/StreamingPlaceholder'
import { TravelPlanReport } from '@/components/report/TravelPlanReport'
import { sampleReport } from '@/data/sampleReport'

const FORM_STORAGE_KEY = 'justgo_plan_form'
const USE_SAMPLE_DATA = import.meta.env.VITE_USE_SAMPLE_REPORT === 'true'

export function ReportPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [formData] = useState<PlanFormData | null>(() => {
    const state = location.state as PlanFormData | null
    if (state && typeof state === 'object' && 'from_city' in state) return state
    try {
      const raw = sessionStorage.getItem(FORM_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as PlanFormData
        return parsed
      }
    } catch {
      // ignore
    }
    return null
  })

  const [backendReport, setBackendReport] = useState<BackendReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState<string | null>(null)

  useEffect(() => {
    if (!formData) {
      navigate('/plan', { replace: true })
      return
    }
  }, [formData, navigate])

  useEffect(() => {
    if (!formData) return

    let cancelled = false
    setLoading(true)
    setFetchError(null)

    const applyData = (data: BackendReport) => {
      setBackendReport(data)
    }

    if (USE_SAMPLE_DATA) {
      applyData(sampleReport)
      setLoading(false)
      return
    }

    fetchPlanReport(formData)
      .then((data) => {
        if (cancelled) return
        applyData(data)
      })
      .catch((err) => {
        if (!cancelled) {
          setFetchError(err instanceof Error ? err.message : 'Something went wrong')
          applyData(sampleReport)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [formData])

  const backendErrors = backendReport?.errors ?? []

  if (!formData) {
    return null
  }

  return (
    <motion.div
      className="min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {fetchError && (
        <div className="sticky top-0 z-[60] border-b border-white/20 bg-[#0a0a0a]/95 backdrop-blur-sm px-4 py-3 text-sm text-zinc-300">
          <span className="font-medium text-zinc-300">Note:</span> {fetchError}. Showing sample report.
        </div>
      )}

      {backendErrors.length > 0 && (
        <div className="sticky top-0 z-[60] border-b border-white/20 bg-white/5 px-4 py-3 text-sm text-zinc-300">
          <p className="font-medium text-[#fafafa]">Notes from the plan</p>
          <ul className="mt-1 list-inside list-disc space-y-0.5">
            {backendErrors.map((msg, i) => (
              <li key={i}>{msg}</li>
            ))}
          </ul>
        </div>
      )}

      <AnimatePresence mode="wait">
        {loading && !backendReport && (
          <div className="container mx-auto px-4 py-12">
            <StreamingPlaceholder />
          </div>
        )}
      </AnimatePresence>

      {backendReport && formData && (
        <TravelPlanReport data={backendReport} formData={formData} />
      )}
    </motion.div>
  )
}
