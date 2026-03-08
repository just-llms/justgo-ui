import type {
  BackendReport,
  ReportState,
  FlightsPayload,
  AccommodationPayload,
  TransportPayload,
  ItineraryPayload,
  TotalCostPayload,
  SourceItem,
} from '@/types/plan'

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h === 0) return `${m}m`
  if (m === 0) return `${h}h`
  return `${h}h ${m}m`
}

/** Parse a cost string like "₹200" or "₹10–₹13 per km" to a number for display; returns 0 if unparseable. */
function parseEstimatedCostToNumber(s: string | null): number {
  if (s == null || s === '') return 0
  const match = s.match(/[\d,]+/)
  if (!match) return 0
  return Number(match[0].replace(/,/g, '')) || 0
}

export function mapBackendReportToReportState(backend: BackendReport): ReportState {
  const flights: BackendReport['flights'] = [...backend.flights].sort(
    (a, b) => a.price - b.price
  )
  const cheapestFlight = flights[0]
  const bestFlight = flights[1] ?? flights[0]

  const flightsPayload: FlightsPayload = {}
  if (cheapestFlight) {
    flightsPayload.cheapest = {
      price_inr: cheapestFlight.price,
      airline: cheapestFlight.airline,
      duration: formatDuration(cheapestFlight.duration_minutes),
      link: cheapestFlight.booking_url ?? '',
    }
  }
  if (bestFlight && bestFlight !== cheapestFlight) {
    flightsPayload.best = {
      price_inr: bestFlight.price,
      airline: bestFlight.airline,
      duration: formatDuration(bestFlight.duration_minutes),
      link: bestFlight.booking_url ?? '',
    }
  } else if (cheapestFlight) {
    flightsPayload.best = flightsPayload.cheapest ?? undefined
  }

  const hotels: BackendReport['hotels'] = [...backend.hotels].sort(
    (a, b) => a.total_price - b.total_price
  )
  const cheapestHotel = hotels[0]
  const bestHotel = hotels[1] ?? hotels[0]

  const accommodationPayload: AccommodationPayload = {}
  if (cheapestHotel) {
    accommodationPayload.cheapest = {
      price_inr: cheapestHotel.total_price,
      title: cheapestHotel.name,
      link: cheapestHotel.booking_url,
    }
  }
  if (bestHotel && bestHotel !== cheapestHotel) {
    accommodationPayload.best = {
      price_inr: bestHotel.total_price,
      title: bestHotel.name,
      link: bestHotel.booking_url,
    }
  } else if (cheapestHotel) {
    accommodationPayload.best = accommodationPayload.cheapest ?? undefined
  }

  const transportItems = backend.transport.slice(0, 2)
  const transportPayload: TransportPayload = {}
  const [first, second] = transportItems
  if (first) {
    transportPayload.cheapest = {
      price_inr: parseEstimatedCostToNumber(first.estimated_cost),
      operator: first.mode,
      mode: first.mode,
      link: first.source_url ?? '',
    }
  }
  if (second) {
    transportPayload.best = {
      price_inr: parseEstimatedCostToNumber(second.estimated_cost),
      operator: second.mode,
      mode: second.mode,
      link: second.source_url ?? '',
    }
  } else if (first) {
    transportPayload.best = transportPayload.cheapest ?? undefined
  }

  const itineraryPayload: ItineraryPayload = backend.itinerary
    ? { markdown: backend.itinerary }
    : { markdown: '' }

  const totalCostPayload: TotalCostPayload = {
    min: backend.budget.total_budget,
    max: backend.budget.total_budget,
  }

  const sources: SourceItem[] = backend.research.map((r) => ({
    title: r.title,
    url: r.source_url ?? '',
    snippet: r.summary,
  }))

  return {
    flights: Object.keys(flightsPayload).length > 0 ? flightsPayload : null,
    accommodation:
      Object.keys(accommodationPayload).length > 0 ? accommodationPayload : null,
    transport: Object.keys(transportPayload).length > 0 ? transportPayload : null,
    itinerary:
      itineraryPayload.markdown && itineraryPayload.markdown.length > 0
        ? itineraryPayload
        : null,
    total_cost: totalCostPayload,
    sources,
    currentStep: null,
  }
}
