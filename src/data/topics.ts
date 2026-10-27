/**
 * Long-tail topic registry for chocolatehillsbohol.com.
 * Phase 1: English only (fil translations are a follow-up batch).
 * All facts (fees, steps, distances) are sourced from ../consts.ts where possible.
 * External links must stay limited to official Philippine government / tourism / UNESCO sources.
 */

export type TopicGroupKey = 'visitor' | 'itineraries' | 'nearby' | 'food' | 'play';

export interface TopicSection {
  id: string;
  heading: string;
  body: string[];
}

export interface TopicContent {
  slug: string;
  group: TopicGroupKey;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: TopicSection[];
  faqs: { q: string; a: string }[];
  related: string[];
}

export const TOPIC_GROUPS: { key: TopicGroupKey; label: string; blurb: string }[] = [
  { key: 'visitor', label: 'Plan Your Visit', blurb: 'Tickets, hours, directions, the viewing deck and parking.' },
  { key: 'itineraries', label: 'Itineraries & Routes', blurb: 'Day trips, combos and weather-smart planning.' },
  { key: 'nearby', label: 'Nearby Attractions', blurb: 'Adventure parks, forests, churches and wildlife.' },
  { key: 'food', label: 'Food & Cafes', blurb: 'Where to eat, drink and taste Boholano specialties.' },
  { key: 'play', label: 'Family, Photos & Eco', blurb: 'Kids, souvenirs, photography and responsible travel.' },
];

export const TOPICS: TopicContent[] = [
  // ───────────────────────── A. VISITOR & LOGISTICS ─────────────────────────
  {
    slug: 'entrance-fee-guide',
    group: 'visitor',
    title: 'Chocolate Hills Entrance Fee 2026 & Ticket Prices — Carmen, Bohol',
    metaDescription:
      'Chocolate Hills Complex entrance fee 2026: ₱100 for adult non-residents, ₱50 for children, free for seniors, PWDs and kids under 6. Philippine residents pay lower rates with valid ID. Read the full ticket guide, environmental fee notes and payment tips before you go.',
    h1: 'Chocolate Hills Entrance Fee 2026 & Ticket Guide',
    intro:
      'The Chocolate Hills Complex in Carmen, Bohol charges a single gate entrance fee that helps maintain the viewing decks, pathways and visitor facilities around the 1,268 conical hills. Rates differ for residents and non-residents, and several visitor categories enter for free — here is exactly what to expect at the ticket counter in 2026.',
    sections: [
      {
        id: 'prices',
        heading: 'Current Ticket Prices',
        body: [
          'Adult non-residents pay ₱100 per person. Children are charged ₱50. Senior citizens, persons with disability (PWDs) and children under six years old enter free of charge.',
          'Philippine residents generally pay reduced rates upon presentation of a valid government-issued ID. Always bring an ID if you think you qualify, because the difference is applied at the gate.',
        ],
      },
      {
        id: 'what-included',
        heading: 'What the Entrance Fee Covers',
        body: [
          'Your ticket grants access to the complex grounds and the main viewing deck staircase (214 steps). It does not include the separate adventure activities at the neighbouring Chocolate Hills Adventure Park, which sells its own passes.',
        ],
      },
      {
        id: 'tips',
        heading: 'Payment Tips & Practical Notes',
        body: [
          'Cash is the safest bet at the rural gate; bring small bills. Confirm the exact amount and any local environmental or development fee on-site, as municipal charges can change.',
          'Keep your receipt — staff may ask to see it at the deck entrance. Arrive before 9 AM to avoid the longest ticket queues on weekends and holidays.',
        ],
      },
    ],
    faqs: [
      { q: 'How much is the Chocolate Hills entrance fee in 2026?', a: 'Adult non-residents pay ₱100 and children ₱50. Seniors, PWDs and under-6s enter free. Residents with valid ID pay lower rates.' },
      { q: 'Do I need to pay again for the viewing deck?', a: 'No. The 214-step main viewing deck is included in the same gate entrance fee.' },
      { q: 'Are there hidden or extra charges?', a: 'The gate fee covers entry and the deck. Parking (₱20–50 per vehicle) and adventure-park activities are charged separately. Confirm any local environmental fee at the counter.' },
    ],
    related: ['parking-facilities', 'viewing-deck-steps', 'opening-hours-best-time'],
  },
  {
    slug: 'opening-hours-best-time',
    group: 'visitor',
    title: 'Best Time to Visit Chocolate Hills & Opening Hours (2026)',
    metaDescription:
      'When to visit Chocolate Hills: dry season January–May turns the hills chocolate-brown, while 6–9 AM is the coolest, least crowded window. Gate hours should be confirmed locally. Plan your timing, sunrise and sunset, and how to dodge the crowds.',
    h1: 'Best Time to Visit Chocolate Hills & Opening Hours',
    intro:
      'Timing makes or breaks a Chocolate Hills trip. The famous "chocolate" colour only appears in the dry months, and the staircase gets hot and busy by mid-morning. This guide covers the best season, the best hour of the day, and how to confirm the current gate hours.',
    sections: [
      {
        id: 'season',
        heading: 'Best Season: January to May',
        body: [
          'The hills earn their name in the dry season (roughly January–May), when the grass covering the cones dries to a brown, chocolatey tone. June–December keeps the landscape lush green — still spectacular, but not "chocolatey".',
        ],
      },
      {
        id: 'time-of-day',
        heading: 'Best Time of Day: 6 AM – 9 AM',
        body: [
          'Arrive early (6:00–9:00 AM) for cooler temperatures, soft photographic light and far fewer visitors. Weekdays are noticeably quieter than weekends and Philippine public holidays.',
        ],
      },
      {
        id: 'hours',
        heading: 'Opening Hours — Confirm Locally',
        body: [
          'Gate hours are set by the local operator and can shift seasonally or on holidays. Treat any published time as a planning estimate and confirm the current schedule on arrival or via the official Bohol tourism channels before a long drive.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the best month to see the hills brown?', a: 'Late March to early May, at the tail of the dry season, usually gives the deepest chocolate-brown colour before the rains return.' },
      { q: 'What time should I arrive to avoid crowds?', a: 'Between 6:00 and 9:00 AM on a weekday. The deck gets busy from late morning onward.' },
      { q: 'Are the hills open all year?', a: 'The complex is generally open year-round, but confirm exact gate hours locally, as they can change on holidays.' },
    ],
    related: ['sunrise-and-sunset-guide', 'rainy-season-alternative-plans', 'entrance-fee-guide'],
  },
  {
    slug: 'how-to-get-there-from-tagbilaran',
    group: 'visitor',
    title: 'How to Get from Tagbilaran to Chocolate Hills (2026 Transport Guide)',
    metaDescription:
      'Tagbilaran to Chocolate Hills: take a Ceres bus from Dao Integrated Bus Terminal (~60–90 min, ₱80–120), a V-hire van, or hire a car/taxi (₱2,000–3,000 one-way). Scooter rental and habal-habal options for the adventurous. Full transport comparison and timings.',
    h1: 'How to Get from Tagbilaran to Chocolate Hills',
    intro:
      'Most travellers reach Carmen and the Chocolate Hills Complex via Tagbilaran, Bohol’s main hub for ferries and buses. Whether you want the cheapest public bus or a private door-to-door ride, here is a clear comparison of every option and how long each takes.',
    sections: [
      {
        id: 'bus',
        heading: 'Ceres Bus from Dao Terminal',
        body: [
          'From the Dao Integrated Bus Terminal in Tagbilaran, board a Ceres bus bound for Carmen. The trip takes about 60–90 minutes and costs roughly ₱80–120. It is the budget-friendly backbone of inter-town travel in Bohol.',
        ],
      },
      {
        id: 'van-car',
        heading: 'Van, Private Car or Taxi',
        body: [
          'Vans (V-hire) depart Tagbilaran for Carmen throughout the day and are faster and more comfortable than the bus. A private car or taxi hire costs about ₱2,000–3,000 one-way — convenient if you want to combine the hills with other countryside stops.',
        ],
      },
      {
        id: 'scooter',
        heading: 'Scooter Rental & the Scenic Route',
        body: [
          'Renting a scooter in Tagbilaran or Panglao (₱350–600/day) lets you drive the ~1.5-hour scenic inland route that passes the Bilar Man-Made Forest. Only attempt this if you are a confident rider; the road is hilly and rural.',
        ],
      },
      {
        id: 'last-mile',
        heading: 'The Last Mile into Carmen',
        body: [
          'From Carmen town proper, a tricycle (₱100–150 round trip) or habal-habal motorcycle taxi (₱50–100) covers the final ~10 minutes up to the Complex entrance.',
        ],
      },
    ],
    faqs: [
      { q: 'How long is the bus from Tagbilaran to Chocolate Hills?', a: 'About 60–90 minutes on a Ceres bus from Dao Integrated Bus Terminal to Carmen.' },
      { q: 'How much is a private car from Tagbilaran?', a: 'Roughly ₱2,000–3,000 one-way, ideal for combining several Bohol countryside stops.' },
      { q: 'Can I rent a scooter and ride there?', a: 'Yes — about a 1.5-hour scenic ride via Bilar Man-Made Forest, but only for confident riders.' },
    ],
    related: ['carmen-bohol-directions', 'bohol-countryside-tour-itinerary', 'parking-facilities'],
  },
  {
    slug: 'carmen-bohol-directions',
    group: 'visitor',
    title: 'Getting to Carmen, Bohol & Navigation Guide for Chocolate Hills',
    metaDescription:
      'Drive, ride or take public transport to Carmen, Bohol — the gateway town to Chocolate Hills Complex (Q5X8+FX4, Loay Interior Road). Google Maps pin, offline map tips, and how to reach the gate from town.',
    h1: 'Getting to Carmen, Bohol & Navigation Guide',
    intro:
      'Carmen is the municipality that hosts the Chocolate Hills Complex, and nearly every route funnels through its town centre before the short climb to the gate. This page gives you the navigation essentials — the exact pin, offline tips, and how to cover the last stretch.',
    sections: [
      {
        id: 'pin',
        heading: 'The Exact Location',
        body: [
          'The Complex sits at Plus Code Q5X8+FX4 on Loay Interior Road, Carmen, Bohol (approx. 9.7986, 124.1675). Drop that code or the "Chocolate Hills Complex" label into Google Maps and it will route you to the entrance.',
        ],
      },
      {
        id: 'offline',
        heading: 'Offline Map Tips',
        body: [
          'Mobile signal and data can drop on rural Bohol roads. Save the Carmen / Chocolate Hills area for offline use in Google Maps before you leave Tagbilaran or Panglao, and screenshot the route as a backup.',
        ],
      },
      {
        id: 'from-town',
        heading: 'From Carmen Town to the Gate',
        body: [
          'Carmen town is small and well signed. From the centre, tricycles (₱100–150 round trip) and habal-habal (₱50–100) make the ~10-minute run to the Complex. Drivers know the hill viewpoint on sight.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the Plus Code for Chocolate Hills?', a: 'Q5X8+FX4 on Loay Interior Road, Carmen, Bohol — you can paste it straight into Google Maps.' },
      { q: 'Do I need offline maps?', a: 'It helps. Signal fades on rural roads, so save the area offline before you set out from the coast.' },
      { q: 'How far is Carmen town from the gate?', a: 'About a 10-minute tricycle or motorcycle-taxi ride uphill from the town centre.' },
    ],
    related: ['how-to-get-there-from-tagbilaran', 'parking-facilities', 'viewing-deck-steps'],
  },
  {
    slug: 'viewing-deck-steps',
    group: 'visitor',
    title: 'Chocolate Hills Viewing Deck: 214 Steps, Accessibility & Tips',
    metaDescription:
      'The main Chocolate Hills viewing deck is reached by 214 steps — about a 10–15 minute climb at a moderate pace. Not wheelchair accessible, but the lower complex is. Tips for seniors, kids, and what to bring.',
    h1: 'Chocolate Hills Viewing Deck: Steps & Accessibility',
    intro:
      'The classic panorama of the conical hills comes from the top of a staircase at the Chocolate Hills Complex in Carmen. Knowing the step count, the climb effort, and the accessibility limits ahead of time helps every traveller plan comfortably.',
    sections: [
      {
        id: 'steps',
        heading: '214 Steps to the Top',
        body: [
          'There are 214 steps leading up to the main viewing deck. At a moderate pace the climb takes roughly 10–15 minutes. There are rest landings along the way, and the reward is the signature 360° view over the 1,268 hills.',
        ],
      },
      {
        id: 'accessibility',
        heading: 'Accessibility & Who Should Prepare',
        body: [
          'The staircase is not wheelchair accessible, and pushchairs are difficult. The lower complex area, car park and on-site café are accessible. Seniors, very young children and anyone with limited mobility should pace themselves and use the rest landings.',
        ],
      },
      {
        id: 'what-to-bring',
        heading: 'What to Bring',
        body: [
          'Wear comfortable closed shoes for the steps, carry water, and bring a hat or umbrella for sun protection. Light snacks are available at the Complex café.',
        ],
      },
    ],
    faqs: [
      { q: 'How many steps are there to the viewing deck?', a: '214 steps, about a 10–15 minute climb at a moderate pace.' },
      { q: 'Is the viewing deck wheelchair accessible?', a: 'No — the staircase is not. The lower complex, car park and café are accessible.' },
      { q: 'Is it safe for kids and seniors?', a: 'Yes with pacing; use the rest landings. Avoid the hottest midday hours.' },
    ],
    related: ['entrance-fee-guide', 'opening-hours-best-time', 'chocolate-hills-with-kids'],
  },
  {
    slug: 'parking-facilities',
    group: 'visitor',
    title: 'Chocolate Hills Parking & Visitor Facilities (Carmen, Bohol)',
    metaDescription:
      'Parking at Chocolate Hills Complex: a spacious lot for buses, vans, cars and motorcycles, ₱20–50 per vehicle. On-site restrooms, a restaurant and café, and a visitor centre. Arrive early for the best spots.',
    h1: 'Chocolate Hills Parking & Facilities',
    intro:
      'Driving yourself to the Chocolate Hills Complex is straightforward thanks to a large on-site parking area and basic visitor services. Here is what to expect for vehicles, restrooms, food and comfort when you arrive.',
    sections: [
      {
        id: 'parking',
        heading: 'Parking Lot & Fees',
        body: [
          'The Complex has a spacious parking lot that accommodates tour buses, vans, cars and motorcycles. The fee is about ₱20–50 per vehicle depending on size. Parking attendants are usually on hand.',
        ],
      },
      {
        id: 'facilities',
        heading: 'Restrooms, Food & Visitor Centre',
        body: [
          'Public restrooms, a restaurant and a café operate within the Complex, so you can refresh before or after the climb. The on-site Chocolate Hills Restaurant & Café serves Filipino comfort food with a view.',
        ],
      },
      {
        id: 'tips',
        heading: 'Arrival Tips',
        body: [
          'Arrive before 9 AM for the best parking spots, especially on weekends and holidays when tour buses fill the lot. Keep valuables with you and lock vehicles.',
        ],
      },
    ],
    faqs: [
      { q: 'How much is parking at Chocolate Hills?', a: 'About ₱20–50 per vehicle, depending on size.' },
      { q: 'Is there food and a restroom on site?', a: 'Yes — public restrooms plus a restaurant and café at the Complex.' },
      { q: 'Is there parking for buses?', a: 'Yes, the lot is large enough for tour buses and vans.' },
    ],
    related: ['entrance-fee-guide', 'viewing-deck-steps', 'where-to-eat-near-chocolate-hills'],
  },

  // ───────────────────────── B. ITINERARIES & ROUTES ─────────────────────────
  {
    slug: 'tagbilaran-chocolate-hills-day-trip',
    group: 'itineraries',
    title: 'Tagbilaran to Chocolate Hills Day Trip Itinerary',
    metaDescription:
      'A ready-to-use Tagbilaran → Chocolate Hills day trip: morning bus or van to Carmen, 214-step deck climb, on-site lunch, and optional Bilar Man-Made Forest stop on the return. Timings and route order.',
    h1: 'Tagbilaran to Chocolate Hills Day Trip Itinerary',
    intro:
      'If you are based in Tagbilaran or just stepped off the ferry, a single day is enough to see the Chocolate Hills comfortably. This itinerary sequences the drive, the climb and a scenic return so you avoid the worst heat and crowds.',
    sections: [
      {
        id: 'morning',
        heading: 'Morning: Travel & Arrive Early',
        body: [
          'Catch a Ceres bus or V-hire from Tagbilaran (Dao Terminal) toward Carmen around 6:30–7:00 AM. Aim to reach the Complex by 8:30 AM to climb the 214 steps before it gets hot and busy.',
        ],
      },
      {
        id: 'midday',
        heading: 'Midday: Deck, Lunch & Photos',
        body: [
          'Spend 1–2 hours at the Complex: climb the deck, explore the lower grounds, and have lunch at the on-site restaurant or café. The visit duration is typically 1–2 hours total.',
        ],
      },
      {
        id: 'return',
        heading: 'Return: Scenic Forest Stop',
        body: [
          'On the way back toward Tagbilaran, break at the Bilar Man-Made Forest (~15 km from Carmen) for photos among the mahogany trees. You’ll be back in the city by mid-afternoon.',
        ],
      },
    ],
    faqs: [
      { q: 'Can I do Chocolate Hills as a day trip from Tagbilaran?', a: 'Easily — allow 6–7 hours round trip including travel, the climb and a lunch stop.' },
      { q: 'What time should I leave Tagbilaran?', a: 'Around 6:30–7:00 AM to beat the heat and crowds at the deck.' },
      { q: 'What should I add on the return?', a: 'The Bilar Man-Made Forest is a perfect 15-km photo stop.' },
    ],
    related: ['how-to-get-there-from-tagbilaran', 'bohol-countryside-tour-itinerary', 'man-made-forest-bohol'],
  },
  {
    slug: 'panglao-to-chocolate-hills-route',
    group: 'itineraries',
    title: 'Panglao Island to Chocolate Hills Travel Guide & Route',
    metaDescription:
      'From Panglao/Alona Beach to Chocolate Hills: ~1.5–2 hours by road via Tagbilaran or a direct scooter ride past Bilar Man-Made Forest. Transport options, travel time and a suggested stop order.',
    h1: 'Panglao to Chocolate Hills: Travel Guide & Route',
    intro:
      'Many visitors stay on Panglao Island for the beaches but want a day on the hills. The drive crosses Bohol’s interior and can include the Man-Made Forest. Here is how to plan the crossing efficiently.',
    sections: [
      {
        id: 'options',
        heading: 'Transport Options',
        body: [
          'You can hire a car/van (₱2,000–3,000 one-way from Tagbilaran, more from Panglao), join a countryside tour, or ride a rented scooter (~1.5-hour scenic drive). Public buses run Tagbilaran–Carmen, so take a Panglao–Tagbilaran transfer first.',
        ],
      },
      {
        id: 'route',
        heading: 'The Route & Timing',
        body: [
          'From Alona Beach, cross the Panglao–Bohol bridge to Tagbilaran, then head inland north toward Carmen — roughly 1.5–2 hours total by road. Leaving by 7 AM keeps the deck visit cool.',
        ],
      },
      {
        id: 'stops',
        heading: 'Suggested Stop Order',
        body: [
          'Climb the hills first, have lunch at the Complex, then stop at Bilar Man-Made Forest on the drive back toward the coast.',
        ],
      },
    ],
    faqs: [
      { q: 'How far is Chocolate Hills from Panglao?', a: 'About 1.5–2 hours by road, depending on traffic and stops.' },
      { q: 'Can I scooter from Alona Beach?', a: 'Yes — a scenic ~1.5-hour inland ride; only for confident riders.' },
      { q: 'Should I book a tour from Panglao?', a: 'A countryside tour is the easiest door-to-door option if you don’t want to self-drive.' },
    ],
    related: ['how-to-get-there-from-tagbilaran', 'bohol-countryside-tour-itinerary', 'man-made-forest-bohol'],
  },
  {
    slug: 'chocolate-hills-and-tarsier-tour',
    group: 'itineraries',
    title: 'Chocolate Hills + Tarsier Sanctuary Combo Tour',
    metaDescription:
      'Combine Chocolate Hills with the Philippine Tarsier Sanctuary (~30 km away in Loboc): morning deck climb, then an afternoon with the world’s smallest primates. Sample route, timings and etiquette.',
    h1: 'Chocolate Hills & Tarsier Sanctuary Combo',
    intro:
      'Two of Bohol’s icons sit within an hour of each other: the conical hills and the tiny Philippine tarsier. Pairing them makes a perfect half-day of nature. This guide sequences the two and explains viewing etiquette.',
    sections: [
      {
        id: 'route',
        heading: 'Sample Route',
        body: [
          'Start at Chocolate Hills Complex in Carmen in the cool morning, climb the deck, then drive ~30 km to the Tarsier Conservation Area in Loboc for the afternoon. Both are on a natural inland loop.',
        ],
      },
      {
        id: 'etiquette',
        heading: 'Tarsier Viewing Etiquette',
        body: [
          'Tarsiers are nocturnal and easily stressed. Keep your voice down, never touch them, and avoid flash photography. The sanctuary sets a calm, protected path for viewing.',
        ],
      },
      {
        id: 'timing',
        heading: 'Timing',
        body: [
          'Allow 1–2 hours at the hills and about an hour at the sanctuary. A private car or van makes the hop between them smooth.',
        ],
      },
    ],
    faqs: [
      { q: 'How far is the Tarsier Sanctuary from Chocolate Hills?', a: 'About 30 km, roughly a 45–60 minute drive in Loboc.' },
      { q: 'Can I do both in one day?', a: 'Yes — it’s a classic half-day nature combo with an early start.' },
      { q: 'Are photos allowed with tarsiers?', a: 'No flash, and keep disturbance minimal; follow the sanctuary’s rules.' },
    ],
    related: ['tarsier-conservation-area', 'bohol-countryside-tour-itinerary', 'opening-hours-best-time'],
  },
  {
    slug: 'loboc-river-cruise-itinerary',
    group: 'itineraries',
    title: 'Chocolate Hills & Loboc River Cruise Half-Day Route',
    metaDescription:
      'Pair the Chocolate Hills deck climb with a Loboc River floating-restaurant lunch cruise (~25 km away). Half-day sample itinerary, buffet notes and how to sequence the two.',
    h1: 'Chocolate Hills & Loboc River Cruise',
    intro:
      'A Loboc River cruise — a buffet lunch aboard a floating restaurant with live music — is a quintessential Bohol experience and pairs naturally with a morning on the hills. This half-day route links them.',
    sections: [
      {
        id: 'route',
        heading: 'Half-Day Sequence',
        body: [
          'Climb Chocolate Hills in the morning, then drive ~25 km to the Loboc River cruise embarkation for a late-morning or midday buffet cruise. The whole combo fits comfortably into a half day.',
        ],
      },
      {
        id: 'cruise',
        heading: 'About the Cruise',
        body: [
          'The floating restaurant cruise includes a Filipino buffet and live music along the scenic Loboc River. Budget roughly ₱850 per person and book ahead on busy days.',
        ],
      },
    ],
    faqs: [
      { q: 'How far is Loboc River from Chocolate Hills?', a: 'About 25 km, a 30–45 minute drive.' },
      { q: 'How much is the Loboc River cruise?', a: 'Around ₱850 per person for the buffet cruise; book ahead on weekends.' },
      { q: 'Is a half day enough for both?', a: 'Yes — hills in the morning, cruise at midday works well.' },
    ],
    related: ['loboc-river-floating-restaurants', 'chocolate-hills-and-tarsier-tour', 'bohol-countryside-tour-itinerary'],
  },
  {
    slug: 'bohol-countryside-tour-itinerary',
    group: 'itineraries',
    title: 'Complete Bohol Countryside Tour Itinerary (Chocolate Hills + Highlights)',
    metaDescription:
      'The classic Bohol countryside loop: Chocolate Hills, Bilar Man-Made Forest, Tarsier Sanctuary, Loboc River, Baclayon Church and more. Full-day sample route, timings and transport.',
    h1: 'Complete Bohol Countryside Tour',
    intro:
      'The Bohol countryside tour is the island’s greatest hits in one loop: the Chocolate Hills, the Bilar Man-Made Forest, tarsiers, a Loboc River cruise and heritage churches. Here is a workable full-day order.',
    sections: [
      {
        id: 'loop',
        heading: 'Full-Day Loop Order',
        body: [
          'Start early at Chocolate Hills (coolest, quietest), then Bilar Man-Made Forest, Tarsier Sanctuary in Loboc, a Loboc River lunch cruise, and on the way back toward Tagbilaran stop at Baclayon Church and the Sipatan Twin Hanging Bridge.',
        ],
      },
      {
        id: 'transport',
        heading: 'How to Do the Loop',
        body: [
          'A private car/van hire or an organised countryside tour is the practical way to cover the ~50–80 km loop in a day. Self-driving on a scooter is possible but long.',
        ],
      },
      {
        id: 'timing',
        heading: 'Timing',
        body: [
          'Plan 8–10 hours door to door from Tagbilaran or Panglao, with the hills first and the coast-side stops last.',
        ],
      },
    ],
    faqs: [
      { q: 'What is included in a Bohol countryside tour?', a: 'Typically Chocolate Hills, Man-Made Forest, tarsiers, Loboc River cruise, and heritage stops like Baclayon Church.' },
      { q: 'How long is the full loop?', a: 'About 8–10 hours from the coast, covering 50–80 km.' },
      { q: 'Should I book a tour or self-drive?', a: 'A car/van hire or organised tour is easiest for the full loop.' },
    ],
    related: ['tagbilaran-chocolate-hills-day-trip', 'man-made-forest-bohol', 'baclayon-church-history'],
  },
  {
    slug: 'rainy-season-alternative-plans',
    group: 'itineraries',
    title: 'Chocolate Hills in the Rainy Season & Wet-Weather Alternatives',
    metaDescription:
      'Visiting Chocolate Hills in the rainy season (June–December): the hills are green, not brown, but still beautiful. Weather tips, what to pack, and rainy-day alternative stops in Bohol.',
    h1: 'Chocolate Hills in the Rainy Season',
    intro:
      'Bohol’s rainy season runs roughly June to December. The hills won’t look chocolate-brown, but the emerald landscape has its own appeal — and with the right plan you can still enjoy the visit and have backups if storms hit.',
    sections: [
      {
        id: 'what-to-expect',
        heading: 'What to Expect',
        body: [
          'In the wet months the grass is lush green rather than brown, so you won’t see the namesake colour. Afternoon showers are common, but mornings are often clear.',
        ],
      },
      {
        id: 'pack',
        heading: 'What to Pack',
        body: [
          'Bring a compact rain jacket or umbrella, quick-dry footwear for the steps, and a waterproof bag for electronics. The deck can be slippery when wet — take the stairs slowly.',
        ],
      },
      {
        id: 'alternatives',
        heading: 'Rainy-Day Alternatives',
        body: [
          'If storms close the outdoor deck, pivot to covered or indoor Bohol stops: the Baclayon Church heritage site, the Loboc River cruise (covered boats), or the Tarsier Sanctuary’s shaded paths.',
        ],
      },
    ],
    faqs: [
      { q: 'Are the hills green in the rainy season?', a: 'Yes — June to December keeps them lush green rather than chocolate-brown.' },
      { q: 'Is it still worth visiting in the wet season?', a: 'Absolutely; the green landscape is beautiful, and mornings are usually clear.' },
      { q: 'What if it storms?', a: 'Have indoor backups like Baclayon Church, the covered Loboc cruise, or the tarsier sanctuary.' },
    ],
    related: ['opening-hours-best-time', 'baclayon-church-history', 'loboc-river-floating-restaurants'],
  },
  {
    slug: 'sunrise-and-sunset-guide',
    group: 'itineraries',
    title: 'Chocolate Hills Sunrise & Sunset Viewing Guide',
    metaDescription:
      'Best spots and timing for sunrise and sunset at Chocolate Hills. The main deck faces the cones for soft morning and late-afternoon light — practical photography and crowd notes.',
    h1: 'Chocolate Hills Sunrise & Sunset Guide',
    intro:
      'Low-angle light makes the conical hills glow, and the viewing deck is the obvious vantage point. This guide covers when to be there and how to capture the hills at their most photogenic.',
    sections: [
      {
        id: 'sunrise',
        heading: 'Sunrise',
        body: [
          'Arriving around 6:00–7:00 AM catches soft, warm light on the hills and almost no crowds. Confirm the gate is open that early; if not, the late-afternoon window is your next best bet.',
        ],
      },
      {
        id: 'sunset',
        heading: 'Sunset',
        body: [
          'Late afternoon (around 4:00–5:30 PM) gives long shadows and golden tones across the cones. The deck stays open into the evening on most days — verify locally.',
        ],
      },
      {
        id: 'photo-tips',
        heading: 'Photography Notes',
        body: [
          'For the classic wide panorama, shoot from the upper deck with a slightly downward angle. A polarising filter helps cut haze on clear dry-season days.',
        ],
      },
    ],
    faqs: [
      { q: 'Can you see sunrise from the Chocolate Hills deck?', a: 'Yes if the gate is open early; arrive ~6–7 AM. Otherwise late afternoon is excellent.' },
      { q: 'Is sunset good for photos?', a: 'Yes — golden low light around 4–5:30 PM is ideal; confirm closing time locally.' },
      { q: 'Where is the best viewpoint?', a: 'The main 214-step viewing deck offers the signature 360° panorama.' },
    ],
    related: ['photography-guide-chocolate-hills', 'opening-hours-best-time', 'viewing-deck-steps'],
  },

  // ───────────────────────── C. NEARBY ATTRACTIONS ─────────────────────────
  {
    slug: 'chocolate-hills-adventure-park',
    group: 'nearby',
    title: 'Chocolate Hills Adventure Park (CHAP) Guide — Carmen, Bohol',
    metaDescription:
      'Next to the Complex, Chocolate Hills Adventure Park offers a bike zip, zipline and rope courses with hill views (entrance from ₱100). What to do, prices and how it pairs with your hills visit.',
    h1: 'Chocolate Hills Adventure Park (CHAP)',
    intro:
      'Just about 1 km from the Chocolate Hills Complex, the Chocolate Hills Adventure Park (CHAP) adds adrenaline to your nature day with ziplines, a "bike zip" and rope courses — all with sweeping views of the cones.',
    sections: [
      {
        id: 'activities',
        heading: 'Activities',
        body: [
          'CHAP is known for its Bike Zip (riding a bike suspended on a cable) and zipline rides, plus rope and canopy challenges. It’s a fun counterpoint to the calm deck viewpoint next door.',
        ],
      },
      {
        id: 'prices',
        heading: 'Entrance & Pricing',
        body: [
          'Entrance starts from around ₱100, with individual rides priced separately. Rates can change, so confirm at the counter. It is a separate ticket from the Chocolate Hills Complex gate.',
        ],
      },
      {
        id: 'combine',
        heading: 'Combine With the Hills',
        body: [
          'Because it’s only ~1 km away, many visitors do the Complex deck climb first, then walk or ride over to CHAP for an active afternoon.',
        ],
      },
    ],
    faqs: [
      { q: 'How far is CHAP from Chocolate Hills Complex?', a: 'About 1 km — easy to combine in one visit.' },
      { q: 'How much is CHAP entrance?', a: 'From around ₱100, with rides priced separately; confirm on site.' },
      { q: 'What is the Bike Zip?', a: 'A signature CHAP ride where you pedal a bike suspended on a cable over the hills.' },
    ],
    related: ['chocolate-hills-with-kids', 'viewing-deck-steps', 'off-the-beaten-path-bohol'],
  },
  {
    slug: 'man-made-forest-bohol',
    group: 'nearby',
    title: 'Bilar Man-Made Forest Visiting Guide (Bohol)',
    metaDescription:
      'The Bilar Man-Made Forest is a 2-km stretch of towering mahogany trees on the Carmen–Bilar highway, ~15 km from Chocolate Hills. History, photo tips and how to stop safely.',
    h1: 'Bilar Man-Made Forest',
    intro:
      'A planted mahogany forest forms a cathedral-like tunnel of trees along the highway between Carmen and Bilar — one of Bohol’s most photographed roadside stops and an easy add-on to any hills trip.',
    sections: [
      {
        id: 'about',
        heading: 'What & Where',
        body: [
          'The Man-Made Forest is roughly a 2-km stretch of dense, even-aged mahogany trees lining both sides of the road, about 15 km from the Chocolate Hills Complex near Bilar.',
        ],
      },
      {
        id: 'photos',
        heading: 'Photography & Safety',
        body: [
          'The straight, shaded tunnel is a favourite for photos. Pull into a safe roadside spot rather than stopping in the travel lane, and watch for traffic.',
        ],
      },
    ],
    faqs: [
      { q: 'How far is the Man-Made Forest from Chocolate Hills?', a: 'About 15 km, on the Carmen–Bilar highway.' },
      { q: 'Is it natural or planted?', a: 'It’s a man-made mahogany plantation forming a scenic tree tunnel.' },
      { q: 'Can I stop for photos?', a: 'Yes — use a safe roadside area and mind traffic.' },
    ],
    related: ['bohol-countryside-tour-itinerary', 'tagbilaran-chocolate-hills-day-trip', 'photography-guide-chocolate-hills'],
  },
  {
    slug: 'baclayon-church-history',
    group: 'nearby',
    title: 'Baclayon Church & Heritage Site Guide (Bohol)',
    metaDescription:
      'Baclayon Church (1727) is one of the oldest stone churches in the Philippines and a National Cultural Treasure, ~45 km from Chocolate Hills. History, what to see and visitor tips.',
    h1: 'Baclayon Church & Heritage Site',
    intro:
      'On the way back toward Tagbilaran, Baclayon Church is one of the oldest stone churches in the Philippines (founded 1727) and a National Cultural Treasure — a calm, historic counterpoint to the natural wonder of the hills.',
    sections: [
      {
        id: 'history',
        heading: 'History',
        body: [
          'Baclayon’s coral-stone church dates to 1727 and is among the best-preserved Spanish-colonial churches in the country. Its museum holds religious artefacts and offers context on Bohol’s Christian heritage.',
        ],
      },
      {
        id: 'visit',
        heading: 'Visiting Tips',
        body: [
          'Dress modestly (cover shoulders and knees), keep voices low, and check opening hours before you go. It’s about 45 km from the Chocolate Hills Complex, near the coast.',
        ],
      },
    ],
    faqs: [
      { q: 'How old is Baclayon Church?', a: 'Founded in 1727, it’s one of the oldest stone churches in the Philippines.' },
      { q: 'How far is it from Chocolate Hills?', a: 'About 45 km, on the return route toward Tagbilaran.' },
      { q: 'Is there a museum?', a: 'Yes — a church museum with colonial religious artefacts.' },
    ],
    related: ['bohol-cultural-heritage-routes', 'bohol-countryside-tour-itinerary', 'rainy-season-alternative-plans'],
  },
  {
    slug: 'tarsier-conservation-area',
    group: 'nearby',
    title: 'Philippine Tarsier Sanctuary Core Guide (Loboc, Bohol)',
    metaDescription:
      'See the world’s smallest primates at the Tarsier Conservation Area in Loboc (~30 km from Chocolate Hills). Entry ~₱60, viewing etiquette, conservation background and best practices.',
    h1: 'Philippine Tarsier Sanctuary',
    intro:
      'The Philippine tarsier — one of the world’s smallest primates — is protected at sanctuaries around Loboc, about 30 km from the Chocolate Hills. Visiting responsibly supports its conservation.',
    sections: [
      {
        id: 'about',
        heading: 'About the Tarsier',
        body: [
          'Tarsiers are tiny, nocturnal primates with huge eyes and a gentle nature. The sanctuary protects them in a shaded, natural setting rather than cages.',
        ],
      },
      {
        id: 'etiquette',
        heading: 'Viewing & Conservation Etiquette',
        body: [
          'Keep quiet, never touch the animals, and avoid flash photography — tarsiers are easily stressed and can be harmed by disturbance. Entry is about ₱60, used for protection efforts.',
        ],
      },
    ],
    faqs: [
      { q: 'How far is the Tarsier Sanctuary from Chocolate Hills?', a: 'About 30 km, near Loboc.' },
      { q: 'How much is entry?', a: 'Around ₱60, supporting conservation.' },
      { q: 'Why no flash photos?', a: 'Tarsiers are highly sensitive to stress and light; flash can harm them.' },
    ],
    related: ['chocolate-hills-and-tarsier-tour', 'bohol-eco-tourism-principles', 'bohol-countryside-tour-itinerary'],
  },
  {
    slug: 'loboc-ecotourism-adventure-park',
    group: 'nearby',
    title: 'Loboc Ecotourism Adventure Park Guide (Bohol)',
    metaDescription:
      'Loboc Ecotourism Adventure Park offers a zipline over the Loboc River valley and canopy activities, near the famous river cruise. What to do, pricing and how to combine with the hills.',
    h1: 'Loboc Ecotourism Adventure Park',
    intro:
      'A short distance from the Loboc River cruise, the Loboc Ecotourism Adventure Park adds ziplines and canopy experiences over the green river valley — a natural pairing with a hills-and-cruise day.',
    sections: [
      {
        id: 'activities',
        heading: 'Activities',
        body: [
          'The park’s signature is a zipline across the Loboc River valley, plus other elevated and canopy activities with views of the rainforest and river below.',
        ],
      },
      {
        id: 'combine',
        heading: 'Combine With the Cruise',
        body: [
          'Because it sits near the cruise embarkation, many visitors do the floating-restaurant lunch and then the zipline in the same afternoon.',
        ],
      },
    ],
    faqs: [
      { q: 'What is at Loboc Ecotourism Adventure Park?', a: 'A zipline over the Loboc River valley and other canopy activities.' },
      { q: 'Is it near the river cruise?', a: 'Yes — easy to combine with the Loboc floating-restaurant cruise.' },
      { q: 'Good for families?', a: 'Yes, with height/age rules; check on site.' },
    ],
    related: ['loboc-river-cruise-itinerary', 'loboc-river-floating-restaurants', 'chocolate-hills-with-kids'],
  },
  {
    slug: 'danao-adventure-park-guide',
    group: 'nearby',
    title: 'Danao Adventure Park Day Trip from Carmen (Bohol)',
    metaDescription:
      'Danao Adventure Park offers extreme activities (plunge, ziplines, caving) in northern Bohol. How far from Carmen/Chocolate Hills, what to do, and a sample day-trip plan.',
    h1: 'Danao Adventure Park Day Trip',
    intro:
      'For travellers chasing adrenaline, Danao Adventure Park in northern Bohol delivers the famous "Plunge" and a slate of ziplines and caving — a bigger day trip north of Carmen.',
    sections: [
      {
        id: 'about',
        heading: 'What to Do',
        body: [
          'Danao is known for extreme experiences like the Plunge (a controlled free-fall/cable ride), ziplines, rappelling and cave exploration, set in a limestone river valley.',
        ],
      },
      {
        id: 'plan',
        heading: 'Day-Trip Planning',
        body: [
          'It’s a longer drive north of Carmen, so budget a full day from the Chocolate Hills area. A private car/van is the practical way to reach it and back.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the Plunge at Danao?', a: 'A signature extreme ride — a controlled free-fall/cable descent in the limestone valley.' },
      { q: 'How far is Danao from Chocolate Hills?', a: 'A considerable drive north; plan a full day with private transport.' },
      { q: 'Is it for beginners?', a: 'Some activities are extreme; check age/health rules on site.' },
    ],
    related: ['chocolate-hills-adventure-park', 'off-the-beaten-path-bohol', 'bohol-countryside-tour-itinerary'],
  },
  {
    slug: 'bohol-cultural-heritage-routes',
    group: 'nearby',
    title: 'Bohol Cultural Heritage Walking Routes',
    metaDescription:
      'Explore Bohol’s heritage: centuries-old stone churches, watchtowers and heritage towns. Suggested cultural routes linking Baclayon, Loboc and Carmen with the Chocolate Hills.',
    h1: 'Bohol Cultural Heritage Routes',
    intro:
      'Beyond the hills, Bohol carries Spanish-colonial heritage — old stone churches, watchtowers and heritage towns. This page links a cultural thread through your countryside loop.',
    sections: [
      {
        id: 'sites',
        heading: 'Key Heritage Sites',
        body: [
          'Baclayon Church (1727) is the headline stop, with Loboc’s heritage church and old coastal watchtowers nearby. These pair naturally with a Carmen-based hills day on the return to Tagbilaran.',
        ],
      },
      {
        id: 'route',
        heading: 'Suggested Route',
        body: [
          'Do the Chocolate Hills in the morning, then follow the inland–coastal road south through Loboc and Baclayon, ending at Tagbilaran — a nature-to-heritage arc in one day.',
        ],
      },
    ],
    faqs: [
      { q: 'What is Bohol’s most famous heritage site?', a: 'Baclayon Church (1727), one of the oldest stone churches in the Philippines.' },
      { q: 'Can I combine heritage with the hills?', a: 'Yes — do the hills first, then heritage stops on the way back to Tagbilaran.' },
      { q: 'Any dress code for churches?', a: 'Yes — cover shoulders and knees and keep quiet inside.' },
    ],
    related: ['baclayon-church-history', 'bohol-countryside-tour-itinerary', 'tarsier-conservation-area'],
  },

  // ───────────────────────── D. FOOD & CAFES ─────────────────────────
  {
    slug: 'where-to-eat-near-chocolate-hills',
    group: 'food',
    title: 'Best Restaurants Near Chocolate Hills (Carmen & Around)',
    metaDescription:
      'Where to eat near Chocolate Hills: the on-site Complex restaurant, Trudis Place and JMJ Eatery in Carmen town (~5–6 km), plus Buzz Café and Gerarda’s farther afield. Distance, hours and how to get back.',
    h1: 'Where to Eat Near Chocolate Hills',
    intro:
      'You won’t go hungry around the hills. From the on-site café to humble carinderias in Carmen town, here is where to refuel — with distances, when they’re open, and how each fits your route.',
    sections: [
      {
        id: 'onsite',
        heading: 'On-Site at the Complex',
        body: [
          'The Chocolate Hills Restaurant & Café sits right at the Complex, serving Filipino comfort food and refreshments with a view — the easiest option before or after the climb.',
        ],
      },
      {
        id: 'carmen',
        heading: 'In Carmen Town (~5–6 km)',
        body: [
          'Trudis Place (~6 km) is a homegrown local eatery popular with residents — adobo, sinigang, grilled fish. JMJ Eatery (~5 km) is carinderia-style for a quick, budget meal. Both are a short tricycle ride from the gate.',
        ],
      },
      {
        id: 'farther',
        heading: 'Farther Afield',
        body: [
          'Buzz Café in Baclayon (~40 km) offers organic ice cream and salads with sea views; Gerarda’s in Tagbilaran (~50 km) is heritage Filipino fine dining. These suit the return leg of a countryside tour.',
        ],
      },
    ],
    faqs: [
      { q: 'Is there food at Chocolate Hills itself?', a: 'Yes — a restaurant and café on site at the Complex.' },
      { q: 'Where do locals eat near the hills?', a: 'Trudis Place and JMJ Eatery in Carmen town, about 5–6 km away.' },
      { q: 'Do I need reservations?', a: 'The on-site café and Carmen eateries don’t usually; Buzz Café/Gerarda’s can get busy.' },
    ],
    related: ['carmen-bohol-local-cafes', 'budget-dining-carmen-bohol', 'food-stops-countryside-tour'],
  },
  {
    slug: 'carmen-bohol-local-cafes',
    group: 'food',
    title: 'Cafes & Coffee Shops Near Chocolate Hills (Carmen, Bohol)',
    metaDescription:
      'Coffee and rest stops near Chocolate Hills: the on-site Complex café, plus Carmen-town cafes for a mid-trip break. What to order, when to stop, and how to fit it into your route.',
    h1: 'Cafes & Coffee Near Chocolate Hills',
    intro:
      'Need a caffeine or air-conditioned break during your hills day? This page rounds up the café options closest to the Complex and how to slot a coffee stop into your visit.',
    sections: [
      {
        id: 'onsite-cafe',
        heading: 'The Complex Café',
        body: [
          'The on-site café at the Chocolate Hills Complex is the most convenient place for coffee, cold drinks and a snack with a hills view — ideal right after the deck climb.',
        ],
      },
      {
        id: 'town-cafes',
        heading: 'Carmen Town Cafés',
        body: [
          'Carmen town, about 5–6 km downhill, has small local cafés and bakeries for a more relaxed break. A tricycle or habal-habal gets you there in minutes.',
        ],
      },
    ],
    faqs: [
      { q: 'Is there coffee at the hills?', a: 'Yes — the on-site Complex café serves coffee and snacks.' },
      { q: 'Are there cafés in Carmen town?', a: 'Yes, small local spots a few km from the gate.' },
      { q: 'When should I take a coffee break?', a: 'Right after the climb, or in town on your way back.' },
    ],
    related: ['where-to-eat-near-chocolate-hills', 'budget-dining-carmen-bohol', 'traditional-boholano-food'],
  },
  {
    slug: 'traditional-boholano-food',
    group: 'food',
    title: 'Traditional Boholano Food & Local Delicacies',
    metaDescription:
      'Boholano specialties to try: Peanut Kisses (the hills-shaped peanut cookies), ube (purple yam) treats, and fresh seafood. Where to buy and taste them around Bohol.',
    h1: 'Traditional Boholano Food & Delicacies',
    intro:
      'Bohol has a sweet, nutty food identity all its own. The most famous souvenir-snack is Peanut Kisses — peanut cookies moulded into tiny chocolate-hill shapes. Here’s what to taste and where.',
    sections: [
      {
        id: 'kisses',
        heading: 'Peanut Kisses & Sweets',
        body: [
          'Peanut Kisses are the iconic Bohol pasalubong: crunchy peanut cookies shaped like the conical hills. You’ll find them at souvenir stalls near the Complex and across the island.',
        ],
      },
      {
        id: 'dishes',
        heading: 'Savory Boholano Dishes',
        body: [
          'Beyond sweets, Boholano tables feature ube (purple yam) in snacks and desserts, fresh seafood from the coast, and hearty stews like adobo and sinigang at local eateries.',
        ],
      },
    ],
    faqs: [
      { q: 'What food is Bohol famous for?', a: 'Peanut Kisses — peanut cookies shaped like the Chocolate Hills — plus ube treats and seafood.' },
      { q: 'Where can I buy Peanut Kisses?', a: 'Souvenir stalls near the Complex and shops around Bohol.' },
      { q: 'Any savory local dishes?', a: 'Adobo, sinigang and fresh seafood at local carinderias.' },
    ],
    related: ['bohol-souvenir-shopping', 'where-to-eat-near-chocolate-hills', 'carmen-bohol-local-cafes'],
  },
  {
    slug: 'loboc-river-floating-restaurants',
    group: 'food',
    title: 'Loboc River Floating Restaurants Guide (Bohol)',
    metaDescription:
      'The Loboc River floating-restaurant lunch cruise: Filipino buffet, live music and riverside scenery (~₱850/person, ~25 km from the hills). Booking tips and what to expect.',
    h1: 'Loboc River Floating Restaurants',
    intro:
      'A Bohol highlight, the Loboc River cruise sends you downstream on a floating restaurant with a Filipino buffet and live music, passing waterfalls and riverside villages.',
    sections: [
      {
        id: 'experience',
        heading: 'The Experience',
        body: [
          'You board a floating restaurant for a slow cruise on the scenic Loboc River with a buffet lunch and live music. The turnaround often features a riverside performance.',
        ],
      },
      {
        id: 'booking',
        heading: 'Booking & Price',
        body: [
          'Budget around ₱850 per person. On weekends and holidays it’s wise to book ahead; the embarkation is about 25 km from the Chocolate Hills Complex.',
        ],
      },
    ],
    faqs: [
      { q: 'How much is the Loboc River cruise?', a: 'Around ₱850 per person for the buffet cruise.' },
      { q: 'Do I need to book?', a: 'Recommended on weekends/holidays; walk-ins possible on quiet days.' },
      { q: 'How far from the hills?', a: 'About 25 km, ~30–45 minutes by road.' },
    ],
    related: ['loboc-river-cruise-itinerary', 'where-to-eat-near-chocolate-hills', 'food-stops-countryside-tour'],
  },
  {
    slug: 'food-stops-countryside-tour',
    group: 'food',
    title: 'Recommended Food Stops Along the Bohol Countryside Tour',
    metaDescription:
      'Plan meals on a Bohol countryside loop: on-site Complex café, Carmen eateries, Loboc River cruise lunch, and Baclayon/Tagbilaran dining on the return. A route-aware eating plan.',
    h1: 'Food Stops on the Countryside Tour',
    intro:
      'A full Bohol countryside loop is long, so spacing your meals matters. This route-aware plan tells you where to eat at each stage — from the hills to the coast.',
    sections: [
      {
        id: 'morning',
        heading: 'Morning: At the Hills',
        body: [
          'Start with the on-site Complex café for coffee and a light bite before the climb, or have a proper breakfast in Carmen town on the way in.',
        ],
      },
      {
        id: 'midday',
        heading: 'Midday: Loboc Cruise',
        body: [
          'Make the Loboc River floating-restaurant lunch your main meal around midday — it’s both food and activity.',
        ],
      },
      {
        id: 'afternoon',
        heading: 'Afternoon: Coastbound',
        body: [
          'On the return toward Tagbilaran, stop at Buzz Café in Baclayon or Gerarda’s in the city for a late snack or dinner.',
        ],
      },
    ],
    faqs: [
      { q: 'Where do I eat on a countryside tour?', a: 'Complex café in the morning, Loboc cruise at midday, coast restaurants on the return.' },
      { q: 'Should lunch be the cruise?', a: 'Yes — it doubles as the signature activity.' },
      { q: 'Any budget options?', a: 'Carmen town carinderias like JMJ Eatery are cheap and local.' },
    ],
    related: ['where-to-eat-near-chocolate-hills', 'loboc-river-floating-restaurants', 'budget-dining-carmen-bohol'],
  },
  {
    slug: 'budget-dining-carmen-bohol',
    group: 'food',
    title: 'Budget-Friendly Dining & Local Eateries in Carmen, Bohol',
    metaDescription:
      'Cheap eats in Carmen near Chocolate Hills: JMJ Eatery and Trudis Place (carinderia-style, ~5–6 km from the gate), plus the on-site café. Prices, what to order, and how to get there.',
    h1: 'Budget Dining in Carmen',
    intro:
      'Travelling on a budget? Carmen town serves honest, inexpensive Filipino meals a few kilometres from the Complex. This page points you to the best value stops.',
    sections: [
      {
        id: 'eateries',
        heading: 'Local Eateries',
        body: [
          'JMJ Eatery (~5 km) and Trudis Place (~6 km) are simple carinderia-style spots in Carmen — adobo, sinigang, grilled fish and rice at local prices, popular with residents.',
        ],
      },
      {
        id: 'getting-there',
        heading: 'Getting There',
        body: [
          'From the Complex gate, a tricycle (₱100–150 round trip) or habal-habal (₱50–100) reaches Carmen town in about 10–15 minutes. Go downhill for a meal, then ride back up.',
        ],
      },
    ],
    faqs: [
      { q: 'Where is the cheapest food near the hills?', a: 'Carmen town carinderias like JMJ Eatery and Trudis Place, ~5–6 km away.' },
      { q: 'How do I get to Carmen town?', a: 'Tricycle or habal-habal from the gate, about 10–15 minutes.' },
      { q: 'What can I eat there?', a: 'Adobo, sinigang, grilled fish and rice at local prices.' },
    ],
    related: ['where-to-eat-near-chocolate-hills', 'carmen-bohol-local-cafes', 'food-stops-countryside-tour'],
  },

  // ───────────────────────── E. FAMILY, PHOTOS & ECO ─────────────────────────
  {
    slug: 'chocolate-hills-with-kids',
    group: 'play',
    title: 'Visiting Chocolate Hills with Kids & Family Guide',
    metaDescription:
      'Tips for families at Chocolate Hills: the 214-step climb with kids, stroller limits, the on-site café, nearby CHAP adventure activities, and a kid-friendly pacing plan.',
    h1: 'Chocolate Hills with Kids & Family',
    intro:
      'The Chocolate Hills can be a great family outing — open space, a fun staircase, and the adventure park next door. This guide covers pacing, strollers, and keeping little ones comfortable.',
    sections: [
      {
        id: 'climb',
        heading: 'The Climb With Kids',
        body: [
          'The 214 steps are manageable for most school-age kids if you use the rest landings and go early before it’s hot. Pushchairs are not practical on the stairs — a carrier works better for toddlers.',
        ],
      },
      {
        id: 'facilities',
        heading: 'Family Facilities',
        body: [
          'The on-site restaurant/café, restrooms and open grounds make a comfortable base. The neighbouring Chocolate Hills Adventure Park adds ziplines and a bike zip for older kids.',
        ],
      },
      {
        id: 'plan',
        heading: 'Pacing Plan',
        body: [
          'Climb early, snack at the café, then let older children try CHAP. Keep the total visit to 1–2 hours to avoid tired, overheated kids.',
        ],
      },
    ],
    faqs: [
      { q: 'Is Chocolate Hills ok for kids?', a: 'Yes — the steps are fine for school-age kids with rest breaks; bring a carrier for toddlers.' },
      { q: 'Are strollers allowed?', a: 'Not practical on the staircase; a baby carrier is better.' },
      { q: 'What is there for older kids?', a: 'The neighbouring CHAP adventure park has ziplines and a bike zip.' },
    ],
    related: ['viewing-deck-steps', 'chocolate-hills-adventure-park', 'bohol-eco-tourism-principles'],
  },
  {
    slug: 'bohol-souvenir-shopping',
    group: 'play',
    title: 'Best Souvenirs to Buy Near Chocolate Hills (Bohol Pasalubong)',
    metaDescription:
      'Souvenir guide near Chocolate Hills: Peanut Kisses, ube treats, woven crafts and T-shirts at Complex stalls and Carmen town. What to buy, prices and authenticity tips.',
    h1: 'Souvenir Shopping Near Chocolate Hills',
    intro:
      'Bring home a taste of Bohol: the hills-shaped Peanut Kisses lead a lineup of snacks, crafts and shirts sold at stalls by the Complex and in Carmen town.',
    sections: [
      {
        id: 'what',
        heading: 'What to Buy',
        body: [
          'Top picks are Peanut Kisses and other peanut/ube sweets, local woven items, and Chocolate Hills T-shirts. Stalls at the Complex entrance are the most convenient.',
        ],
      },
      {
        id: 'tips',
        heading: 'Shopping Tips',
        body: [
          'Compare a couple of stalls for packaged sweets, check sealed expiry dates, and carry small cash. Carmen town shops often have similar items at lower prices.',
        ],
      },
    ],
    faqs: [
      { q: 'What souvenir is Bohol known for?', a: 'Peanut Kisses — peanut cookies shaped like the hills — plus ube treats and crafts.' },
      { q: 'Where do I buy them near the hills?', a: 'Stalls at the Complex entrance and shops in Carmen town.' },
      { q: 'Should I pay in cash?', a: 'Yes — small bills are easiest at the stalls.' },
    ],
    related: ['traditional-boholano-food', 'budget-dining-carmen-bohol', 'carmen-bohol-directions'],
  },
  {
    slug: 'photography-guide-chocolate-hills',
    group: 'play',
    title: 'Chocolate Hills Photography Guide: Angles, Light & Drone Tips',
    metaDescription:
      'How to photograph Chocolate Hills: best angles from the 214-step deck, golden-hour timing, and drone rules in the Philippines. Composition tips and gear to bring.',
    h1: 'Chocolate Hills Photography Guide',
    intro:
      'The conical hills are one of the Philippines’ most photogenic landscapes. This guide covers the best vantage points, the light that makes them pop, and the rules if you want to fly a drone.',
    sections: [
      {
        id: 'angles',
        heading: 'Best Angles',
        body: [
          'The upper viewing deck gives the classic 360° panorama. Shoot slightly downward to compress the cone field, and include a sliver of sky for depth. Arrive early for clean, haze-free light.',
        ],
      },
      {
        id: 'light',
        heading: 'Light & Timing',
        body: [
          'Soft morning (6–9 AM) and late-afternoon (4–5:30 PM) light are best. In the dry season the brown cones glow; in the wet season the green tones photograph richly.',
        ],
      },
      {
        id: 'drones',
        heading: 'Drone Rules',
        body: [
          'Recreational drone flight in the Philippines requires registration with the Civil Aviation Authority (CAAP) and compliance with no-fly rules near people and settlements. Always confirm on-site whether flying is permitted at the Complex before launching.',
        ],
      },
    ],
    faqs: [
      { q: 'Where is the best photo spot?', a: 'The top of the 214-step viewing deck for the signature panorama.' },
      { q: 'When is light best?', a: 'Early morning (6–9 AM) and late afternoon (4–5:30 PM).' },
      { q: 'Can I fly a drone?', a: 'Only if CAAP-registered and allowed on-site; confirm locally first.' },
    ],
    related: ['sunrise-and-sunset-guide', 'viewing-deck-steps', 'man-made-forest-bohol'],
  },
  {
    slug: 'hiking-and-trekking-around-carmen',
    group: 'play',
    title: 'Hiking & Outdoor Trekking Trails Near Carmen, Bohol',
    metaDescription:
      'Outdoor trails near Carmen beyond the deck: the Complex grounds, the Bilar Man-Made Forest, and rural countryside walks. Difficulty, what to bring, and safety notes.',
    h1: 'Hiking & Trekking Around Carmen',
    intro:
      'If you want to stretch your legs beyond the staircase, Carmen and surrounding Bohol offer gentle forest and countryside walking — from the Man-Made Forest to rural trails. Here’s where to roam.',
    sections: [
      {
        id: 'forest',
        heading: 'Man-Made Forest & Countryside',
        body: [
          'The Bilar Man-Made Forest is an easy, flat walk among mahogany trees. The wider Carmen countryside has quiet rural roads and rice-field paths good for a relaxed trek.',
        ],
      },
      {
        id: 'prepare',
        heading: 'What to Bring & Safety',
        body: [
          'Carry water, sun protection and closed shoes. Tell someone your route, avoid hiking in heavy rain (slippery, leeches), and don’t enter private or fenced land without permission.',
        ],
      },
    ],
    faqs: [
      { q: 'Are there hikes near Chocolate Hills?', a: 'Yes — the Man-Made Forest walk and rural Carmen countryside paths.' },
      { q: 'Is the Man-Made Forest an easy walk?', a: 'Yes — flat and shaded along the highway.' },
      { q: 'What should I bring?', a: 'Water, sun protection, closed shoes; avoid heavy rain.' },
    ],
    related: ['man-made-forest-bohol', 'off-the-beaten-path-bohol', 'bohol-eco-tourism-principles'],
  },
  {
    slug: 'bohol-eco-tourism-principles',
    group: 'play',
    title: 'Eco-Tourism & Sustainable Travel in Bohol',
    metaDescription:
      'Responsible travel at Chocolate Hills and Bohol: leave-no-trace, respect tarsiers and wildlife, support local eateries, and protect the hills. Practical eco-tips for visitors.',
    h1: 'Eco-Tourism & Sustainable Travel in Bohol',
    intro:
      'Bohol’s natural wonders — the hills, tarsiers and forests — survive on responsible visiting. This page shares simple, practical ways to tread lightly while you explore.',
    sections: [
      {
        id: 'leave-no-trace',
        heading: 'Leave No Trace',
        body: [
          'Take all rubbish with you, stay on marked paths and viewpoints, and don’t pick plants or disturb the cone slopes. The hills are a protected natural monument.',
        ],
      },
      {
        id: 'wildlife',
        heading: 'Respect Wildlife',
        body: [
          'With tarsiers and other wildlife, keep distance, stay quiet and never feed animals. Your calm behaviour directly supports their conservation.',
        ],
      },
      {
        id: 'local',
        heading: 'Support Local, Responsibly',
        body: [
          'Eat at local Carmen eateries, buy sealed local products, and choose operators that follow conservation rules. Small choices keep tourism benefits in the community.',
        ],
      },
    ],
    faqs: [
      { q: 'How can I be eco-friendly at the hills?', a: 'Take rubbish with you, stay on paths, and don’t disturb the slopes.' },
      { q: 'Why no flash near tarsiers?', a: 'Flash and noise stress them; quiet, no-flash viewing protects them.' },
      { q: 'How do I support locals responsibly?', a: 'Eat at local spots and buy sealed products from legitimate stalls.' },
    ],
    related: ['tarsier-conservation-area', 'hiking-and-trekking-around-carmen', 'chocolate-hills-with-kids'],
  },
  {
    slug: 'off-the-beaten-path-bohol',
    group: 'play',
    title: 'Off-the-Beaten-Path Exploration Around Carmen, Bohol',
    metaDescription:
      'Less-crowded spots near Carmen and Chocolate Hills: rural barangays, small viewpoints, the Man-Made Forest back roads, and quiet heritage. Ideas for travellers avoiding the crowds.',
    h1: 'Off-the-Beaten-Path Around Carmen',
    intro:
      'Beyond the main deck, Carmen and inland Bohol hide quieter experiences — rural villages, secondary viewpoints and back roads through the forest. Here are ideas for escaping the tour buses.',
    sections: [
      {
        id: 'ideas',
        heading: 'Quiet Spots',
        body: [
          'Explore Carmen’s rural barangays on foot or scooter, take the less-travelled side of the Bilar Man-Made Forest, and seek small local eateries instead of the Complex stalls.',
        ],
      },
      {
        id: 'respect',
        heading: 'Explore Respectfully',
        body: [
          'Stick to public roads and viewpoints, ask before photographing people, and be mindful that these are living communities, not just scenery.',
        ],
      },
    ],
    faqs: [
      { q: 'What is there to do off the tourist path near Carmen?', a: 'Rural barangay walks, forest back roads, and local eateries.' },
      { q: 'Is it safe to explore rural Bohol?', a: 'Generally yes — stay on public roads and ask before photographing locals.' },
      { q: 'How do I avoid crowds at the hills?', a: 'Arrive before 9 AM on a weekday and skip holiday dates.' },
    ],
    related: ['hiking-and-trekking-around-carmen', 'bohol-eco-tourism-principles', 'carmen-bohol-directions'],
  },
];

export function getTopic(slug: string): TopicContent | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

export function topicsByGroup(group: TopicGroupKey): TopicContent[] {
  return TOPICS.filter((t) => t.group === group);
}
