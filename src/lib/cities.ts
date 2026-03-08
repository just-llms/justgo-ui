// Indian cities for autocomplete (subset; expand as needed)
export const INDIAN_CITIES = [
  'Bengaluru',
  'Mumbai',
  'Delhi',
  'Chennai',
  'Kolkata',
  'Hyderabad',
  'Pune',
  'Ahmedabad',
  'Jaipur',
  'Lucknow',
  'Kochi',
  'Goa',
  'Manali',
  'Shimla',
  'Munnar',
  'Ooty',
  'Udaipur',
  'Jodhpur',
  'Rishikesh',
  'Leh',
  'Srinagar',
  'Darjeeling',
  'Gangtok',
  'Port Blair',
  'Mysuru',
  'Nagpur',
  'Indore',
  'Chandigarh',
  'Bhopal',
  'Visakhapatnam',
  'Coimbatore',
  'Mangaluru',
  'Thiruvananthapuram',
  'Guwahati',
  'Dehradun',
  'Haridwar',
  'Varanasi',
  'Agra',
  'Amritsar',
].sort()

export function filterCities(query: string): string[] {
  const q = query.trim().toLowerCase()
  if (!q) return INDIAN_CITIES.slice(0, 10)
  return INDIAN_CITIES.filter((c) => c.toLowerCase().includes(q)).slice(0, 10)
}
