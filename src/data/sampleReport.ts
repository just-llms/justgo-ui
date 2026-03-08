import type { BackendReport } from '@/types/plan'

/** Sample backend report for UI development when API is unavailable. */
export const sampleReport: BackendReport = {
  status: 'done',
  budget: {
    total_budget: 120000,
    flight_budget: 48000,
    hotel_budget: 42000,
    transport_budget: 12000,
    activities_budget: 18000,
  },
  research: [
    {
      category: 'attraction',
      title: 'Unique Adventure Activities',
      summary:
        'Delhi and the NCR region offer unconventional adventures including paramotoring, hot air balloon safaris, indoor ice skating, and skateboarding.',
      source_url: 'https://www.thedelhitours.com/blog/weekend-adventure-activities-in-delhi-ncr/',
    },
    {
      category: 'tip',
      title: 'Vegetarian Dining Options',
      summary:
        'Delhi is highly vegetarian-friendly. Recommended spots include Kiara Soul Kitchen, Saravana Bhawan, and Burma Burma.',
      source_url: 'https://www.reddit.com/r/delhi/comments/1puuisv/best_pure_veg_restaurant_in_delhi/',
    },
    {
      category: 'weather',
      title: 'Late October Weather',
      summary:
        'Late October in Delhi is generally transitionary, becoming cool and occasionally chilly. Pack light layers.',
      source_url: null,
    },
  ],
  research_count: 3,
  flights: [
    {
      airline: 'AIR INDIA',
      flight_number: '2887 / 2541',
      departure_time: '2026-10-22T13:35:00',
      arrival_time: '2026-10-22T18:55:00',
      duration_minutes: 320,
      stops: 1,
      price: 11342.62,
      currency: 'INR',
      booking_url: null,
      source: 'Amadeus',
    },
    {
      airline: 'AIR INDIA',
      flight_number: '2824 / 2834',
      departure_time: '2026-10-22T14:15:00',
      arrival_time: '2026-10-22T20:30:00',
      duration_minutes: 375,
      stops: 1,
      price: 10227.79,
      currency: 'INR',
      booking_url: null,
      source: 'Amadeus',
    },
  ],
  hotels: [
    {
      name: 'Pvt bedroom@gk2+private balcony +Wifi+ projector',
      location: 'Delhi',
      price_per_night: 5543.5,
      total_price: 11087.0,
      rating: 5.0,
      amenities: ['1 bedroom, 1 bed'],
      booking_url: 'https://www.airbnb.com/rooms/1410599400228107602',
      source: 'Airbnb',
    },
    {
      name: 'Huge Sunlit Room@ gk2 + Massive Washroom+ Theatre',
      location: 'Delhi',
      price_per_night: 6571.0,
      total_price: 13142.0,
      rating: 5.0,
      amenities: ['1 bedroom, 1 bed'],
      booking_url: 'https://www.airbnb.com/rooms/1614556969095617122',
      source: 'Airbnb',
    },
  ],
  transport: [
    {
      mode: 'Delhi Metro',
      description:
        'Fast and reliable rapid transit. Use the Delhi Metro or One Delhi app. Tourist cards for unlimited travel are available.',
      estimated_cost: '1-day Tourist Card: ₹200 (includes ₹50 deposit)',
      availability_notes: 'Approx. 05:30 AM – 11:30 PM',
      source_url: 'https://www.tripsavvy.com/guide-to-using-delhi-transport-1539749',
    },
    {
      mode: 'App-based Taxi (Uber/Ola)',
      description: 'Use ride-sharing apps for transparent pricing. 24/7 via mobile app.',
      estimated_cost: 'Approximately ₹10–₹13 per kilometer',
      availability_notes: '24/7 via mobile app',
      source_url: 'https://www.lonelyplanet.com/articles/getting-around-delhi',
    },
  ],
  itinerary: `### Flight Selection
**Recommended:** Air India 2887 / 2541 — arrives 18:55, so you can reach your hotel at a reasonable hour.

### Accommodation
**Huge Sunlit Room @ GK2** — theatre experience, sunlit room, 5.0/5, safe upscale neighborhood.

---

### Day 1: Arrival (Oct 22)
- **Evening:** Arrive at IGI. Take Airport Metro Express then Uber/Ola to GK2.
- **Night:** Check in. Vegetarian dinner at a local cafe or via food apps.

### Day 2: Adventure & Nature (Oct 23)
- **Morning:** Asola Bhatti Wildlife Sanctuary — light nature trek. Finish by early afternoon.
- **Afternoon:** Lunch at Saravana Bhawan. Relax at Deer Park / Hauz Khas Lake.
- **Evening:** Dilli Haat for handicrafts and regional snacks.

### Day 3: Relaxation & Departure (Oct 24)
- **Morning:** Garden of Five Senses.
- **Afternoon:** Lunch at Kiara Soul Kitchen. Head to airport for return flight.

---

### Estimated cost (2 adults)
| Item | INR |
|------|-----|
| Flights | ₹22,684 |
| Accommodation (2 nights) | ₹13,142 |
| Transport | ₹6,000 |
| Meals | ₹12,000 |
| **Total** | **~₹61,826** |

*Budget well within ₹120,000 limit.*
`,
  errors: [],
}
