/**
 * Open-Meteo Geocoding API – no API key required.
 * https://open-meteo.com/en/docs/geocoding-api
 */

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'

export interface GeocodingResult {
  id: number
  name: string
  country: string
  country_code: string
  latitude: number
  longitude: number
  timezone?: string
}

interface OpenMeteoResponse {
  results?: Array<{
    id: number
    name: string
    latitude: number
    longitude: number
    country_code?: string
    country?: string
    timezone?: string
  }>
}

/** Search cities/locations globally. Min 2 characters (API returns empty for 1 char). */
export async function searchLocations(query: string): Promise<GeocodingResult[]> {
  const q = query.trim()
  if (q.length < 2) return []

  const params = new URLSearchParams({
    name: q,
    count: '10',
    language: 'en',
  })
  const res = await fetch(`${GEOCODING_URL}?${params}`)
  if (!res.ok) return []
  const data = (await res.json()) as OpenMeteoResponse
  const results = data.results ?? []
  return results.map((r) => ({
    id: r.id,
    name: r.name,
    country: r.country ?? r.country_code ?? '',
    country_code: r.country_code ?? '',
    latitude: r.latitude,
    longitude: r.longitude,
    timezone: r.timezone,
  }))
}

/** Display label: "City, Country" */
export function formatLocationLabel(result: GeocodingResult): string {
  return result.country ? `${result.name}, ${result.country}` : result.name
}
