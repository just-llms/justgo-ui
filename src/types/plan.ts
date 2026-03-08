// Form data (user input)
export interface PlanFormData {
  from_city: string
  to_destination: string
  departure_date: string
  return_date: string
  adults: number
  children: number
  budget_min: number
  budget_max: number
  trip_style: string[]
  notes: string
}

// Report section types (streamed from backend)
export interface FlightOption {
  price_inr: number
  airline: string
  duration: string
  link: string
  summary?: string
}

export interface AccommodationOption {
  price_inr: number
  title: string
  photo_url?: string
  link: string
  summary?: string
}

export interface TransportOption {
  price_inr: number
  operator: string
  mode: string
  link: string
  summary?: string
}

export interface FlightsPayload {
  best?: FlightOption
  cheapest?: FlightOption
}

export interface AccommodationPayload {
  best?: AccommodationOption
  cheapest?: AccommodationOption
}

export interface TransportPayload {
  best?: TransportOption
  cheapest?: TransportOption
}

export interface ItineraryPayload {
  markdown?: string
  days?: { day: number; title: string; content: string }[]
}

export interface TotalCostPayload {
  min: number
  max: number
}

export interface SourceItem {
  title: string
  url: string
  snippet?: string
}

// Stream event envelope (SSE or NDJSON)
export type StreamEventType =
  | 'flights'
  | 'accommodation'
  | 'transport'
  | 'itinerary'
  | 'total_cost'
  | 'sources'
  | 'step'

export interface StreamEvent {
  type: StreamEventType
  data?:
    | FlightsPayload
    | AccommodationPayload
    | TransportPayload
    | ItineraryPayload
    | TotalCostPayload
    | SourceItem[]
    | string
}

// Report state (accumulated on Report page)
export interface ReportState {
  flights: FlightsPayload | null
  accommodation: AccommodationPayload | null
  transport: TransportPayload | null
  itinerary: ItineraryPayload | null
  total_cost: TotalCostPayload | null
  sources: SourceItem[]
  currentStep: string | null
}

export const TRIP_STYLE_OPTIONS = [
  'Adventure',
  'Relaxed',
  'Foodie',
  'Family',
  'Budget',
  'Cultural',
] as const

export const BUDGET_MIN = 20_000
export const BUDGET_MAX = 150_000

// Backend response (single JSON)
export interface BackendBudget {
  total_budget: number
  flight_budget: number
  hotel_budget: number
  transport_budget: number
  activities_budget: number
}

export interface BackendResearchItem {
  category: string
  title: string
  summary: string
  source_url: string | null
}

export interface BackendFlight {
  airline: string
  flight_number: string
  departure_time: string
  arrival_time: string
  duration_minutes: number
  stops: number
  price: number
  currency: string
  booking_url: string | null
  source: string
}

export interface BackendHotel {
  name: string
  location: string
  price_per_night: number
  total_price: number
  rating: number
  amenities: string[]
  booking_url: string
  source: string
}

export interface BackendTransportItem {
  mode: string
  description: string
  estimated_cost: string | null
  availability_notes: string | null
  source_url: string | null
}

export interface BackendReport {
  status: string
  budget: BackendBudget
  research: BackendResearchItem[]
  research_count: number
  flights: BackendFlight[]
  hotels: BackendHotel[]
  transport: BackendTransportItem[]
  itinerary: string
  errors: string[]
}
