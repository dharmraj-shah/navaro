export type Departure = {
  startDate: string
  endDate: string
  label: string
}

export type ItineraryDay = {
  day: number
  title: string
  description: string
}

export type Amenity = {
  icon: string
  label: string
}

export type Destination = {
  name: string
  country: string
  region: 'Asia' | 'Europe' | 'Middle East' | 'Africa'
  slug: string
  price: number
  priceLabel: string
  image: string
  galleryImages: string[]
  nights: number
  days: number
  stars: number
  hotelLabel: string
  perks: string[]
  description: string
  overview: string
  itinerary: ItineraryDay[]
  amenities: Amenity[]
  included: string[]
  notIncluded: string[]
  departures: Departure[]
}

const today = new Date()

export const getNextDeparture = (dest: Destination): Departure | null =>
  dest.departures.find(d => new Date(d.startDate) > today) ?? null

export const getDepartureStatus = (startDate: string) =>
  new Date(startDate) > today ? 'upcoming' : 'past'

export const destinations: Destination[] = [
  {
    name: 'Bali',
    country: 'Indonesia',
    region: 'Asia',
    slug: 'bali',
    price: 2200,
    priceLabel: 'From $2,200',
    image: 'https://images.unsplash.com/photo-1547299001-f89cc4bcd8a1?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    galleryImages: [
      'https://images.unsplash.com/photo-1547299001-f89cc4bcd8a1?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80',
    ],
    nights: 7,
    days: 8,
    stars: 5,
    hotelLabel: '5-Star Jungle Villa',
    perks: ['Private villa with pool', 'Airport transfers included', 'Daily breakfast'],
    description: 'Lush rice terraces, ancient temples and vibrant beach culture await the solo explorer.',
    overview: 'Explore the island of the gods on this carefully curated 8-day Bali experience. From the spiritual heartland of Ubud to the dramatic cliffs of Uluwatu, every day is designed to show you the real Bali — not the tourist version. You\'ll stay in a private villa, eat where the locals eat, and leave with experiences that stay with you forever.',
    itinerary: [
      { day: 1, title: 'Arrival in Bali — Welcome to Paradise', description: 'Private airport transfer to your villa in Ubud. Evening welcome dinner with the group.' },
      { day: 2, title: 'Ubud Rice Terraces & Monkey Forest', description: 'Morning visit to the iconic Tegallalang Rice Terraces. Afternoon exploring the Sacred Monkey Forest Sanctuary.' },
      { day: 3, title: 'Mt. Batur Sunrise Hike', description: 'Pre-dawn hike to the summit of Mt. Batur for a breathtaking sunrise. Return for a hot spring soak and rest.' },
      { day: 4, title: 'Nusa Penida Island Tour', description: 'Full day on Nusa Penida — Kelingking Beach, Angel\'s Billabong and Broken Beach. One of Bali\'s most dramatic coastlines.' },
      { day: 5, title: 'Transfer to Seminyak — Beach Day', description: 'Afternoon transfer to Seminyak. Spend the evening at one of Bali\'s legendary beach clubs.' },
      { day: 6, title: 'Uluwatu Temple & Kecak Fire Dance', description: 'Visit the clifftop Uluwatu Temple at sunset. Watch the traditional Kecak fire dance as the sun drops into the ocean.' },
      { day: 7, title: 'Water Sports in Nusa Dua', description: 'Morning of water sports — jet ski, parasailing, banana boat. Afternoon free for shopping or spa.' },
      { day: 8, title: 'Departure Day', description: 'Morning at leisure. Private airport transfer for your onward journey.' },
    ],
    amenities: [
      { icon: '🏨', label: '7 Nights Villa Stay' },
      { icon: '🍳', label: 'Daily Breakfast' },
      { icon: '🚗', label: 'Airport Transfers' },
      { icon: '🎯', label: 'All Entry Fees' },
      { icon: '🧭', label: 'Private Guided Tours' },
      { icon: '🏊', label: 'Private Plunge Pool' },
      { icon: '🤿', label: 'Snorkelling Gear' },
      { icon: '📸', label: 'Photo Stops Included' },
    ],
    included: [
      '7 nights accommodation in a 5-star jungle villa',
      'Daily breakfast throughout the trip',
      'Private airport pick-up and drop-off',
      'All entry fees and activity costs',
      'Nusa Penida island tour',
      'Mt. Batur sunrise hike with guide',
      'Kecak fire dance at Uluwatu',
      'Water sports session in Nusa Dua',
      'Dedicated trip coordinator',
    ],
    notIncluded: [
      'International flights',
      'Travel insurance',
      'Visa fees',
      'Personal expenses and shopping',
      'Lunch and dinner (unless specified)',
      'Tips for guides and drivers',
    ],
    departures: [
      { startDate: '2025-11-03', endDate: '2025-11-10', label: '3 Nov – 10 Nov 2025' },
      { startDate: '2026-06-08', endDate: '2026-06-15', label: '8 Jun – 15 Jun 2026' },
    ],
  },
  {
    name: 'Tokyo',
    country: 'Japan',
    region: 'Asia',
    slug: 'tokyo',
    price: 2800,
    priceLabel: 'From $2,800',
    image: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
      'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800&q=80',
      'https://images.unsplash.com/photo-1490761668535-35497054945e?w=800&q=80',
    ],
    nights: 8,
    days: 9,
    stars: 5,
    hotelLabel: '5-Star Boutique Hotel',
    perks: ['Curated city experiences', 'Private transfers', 'Welcome dinner'],
    description: 'A dazzling collision of ultramodern and traditional, from neon-lit skyscrapers to historic temples.',
    overview: 'Tokyo is unlike any city on earth — and this 9-day immersion proves it. From the electric chaos of Shinjuku to the serene temples of Asakusa, you\'ll experience Tokyo at its fullest. Stay in a boutique hotel in the heart of the city, eat your way through the world\'s greatest food scene, and discover why solo travellers fall in love with Japan forever.',
    itinerary: [
      { day: 1, title: 'Arrival in Tokyo — Check-in & Explore Shinjuku', description: 'Private airport transfer. Evening welcome dinner in Shinjuku. First glimpse of Tokyo at night.' },
      { day: 2, title: 'Asakusa, Senso-ji & Akihabara', description: 'Morning at the ancient Senso-ji Temple. Afternoon in Akihabara — the electric town of anime and tech.' },
      { day: 3, title: 'Harajuku, Meiji Shrine & Omotesando', description: 'Visit the tranquil Meiji Shrine. Explore the quirky fashion streets of Harajuku and luxury boutiques of Omotesando.' },
      { day: 4, title: 'Day Trip to Nikko', description: 'Bullet train to Nikko — UNESCO World Heritage shrines and stunning mountain scenery. Return to Tokyo by evening.' },
      { day: 5, title: 'Shibuya Crossing & Teamlab Planets', description: 'Experience the world-famous Shibuya Crossing. Evening at the immersive Teamlab digital art installation.' },
      { day: 6, title: 'Tsukiji Market & Tokyo Bay', description: 'Early morning sushi breakfast at Tsukiji. Afternoon cruise on Tokyo Bay with views of Rainbow Bridge.' },
      { day: 7, title: 'Day Trip to Kamakura', description: 'Visit the Great Buddha of Kamakura. Explore coastal temples and the bamboo paths of Hokokuji.' },
      { day: 8, title: 'Free Day — Ginza & Rooftop Bars', description: 'Spend the day at your own pace. Evening farewell dinner at a Tokyo rooftop restaurant.' },
      { day: 9, title: 'Departure Day', description: 'Private transfer to Narita or Haneda airport. Sayonara, Tokyo.' },
    ],
    amenities: [
      { icon: '🏨', label: '8 Nights Hotel Stay' },
      { icon: '🍱', label: 'Daily Breakfast' },
      { icon: '🚄', label: 'Bullet Train Passes' },
      { icon: '🚗', label: 'Private Transfers' },
      { icon: '🎯', label: 'All Entry Fees' },
      { icon: '🧭', label: 'Guided City Tours' },
      { icon: '🍣', label: 'Welcome Dinner' },
      { icon: '📍', label: 'Trip Coordinator' },
    ],
    included: [
      '8 nights at a 5-star boutique hotel in central Tokyo',
      'Daily breakfast',
      'Private airport transfers both ways',
      'Bullet train day trips to Nikko and Kamakura',
      'Teamlab Planets entry',
      'All guided tour fees',
      'Welcome dinner on arrival night',
      'Dedicated trip coordinator throughout',
    ],
    notIncluded: [
      'International flights',
      'Travel insurance',
      'Japan Rail Pass upgrade',
      'Lunch and dinner (unless specified)',
      'Personal shopping and expenses',
      'Tips for guides',
    ],
    departures: [
      { startDate: '2026-03-30', endDate: '2026-04-07', label: '30 Mar – 7 Apr 2026' },
      { startDate: '2026-10-12', endDate: '2026-10-20', label: '12 Oct – 20 Oct 2026' },
    ],
  },
  {
    name: 'Ibiza',
    country: 'Spain',
    region: 'Europe',
    slug: 'ibiza',
    price: 2500,
    priceLabel: 'From $2,500',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    galleryImages: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    ],
    nights: 6,
    days: 7,
    stars: 4,
    hotelLabel: '4-Star Boutique Hotel',
    perks: ['Private beach access', 'Yacht day trip', 'All transfers included'],
    description: 'Beyond the parties lies a stunning island of hidden coves, whitewashed villages and crystal waters.',
    overview: 'Ibiza is so much more than its reputation. This 7-day curated experience shows you the island that most tourists never find — hidden coves accessible only by boat, whitewashed hilltop villages, world-class sunset spots and the most beautiful turquoise water in the Mediterranean. Perfect for solo explorers who want culture, adventure and a bit of magic.',
    itinerary: [
      { day: 1, title: 'Arrival — Welcome to the White Island', description: 'Transfer to your boutique hotel in Ibiza Town. Evening walk through Dalt Vila, the UNESCO-listed old town.' },
      { day: 2, title: 'Hidden Coves by Boat', description: 'Private boat trip to discover the secret coves of the north — Es Portitxol, Cala d\'en Serra. Snorkelling in crystal clear water.' },
      { day: 3, title: 'Yacht Day Trip to Formentera', description: 'Day sail to Formentera — the untouched island with Caribbean-blue waters. Lunch on the beach.' },
      { day: 4, title: 'North Villages & Hippy Markets', description: 'Explore Sant Joan, Santa Gertrudis and the famous Las Dalias hippy market. Lunch at a family-run finca.' },
      { day: 5, title: 'Salinas Beach & Sunset at Café del Mar', description: 'Morning at Salinas Natural Park beach. Evening at the legendary Café del Mar for the iconic Ibiza sunset.' },
      { day: 6, title: 'Free Day & Farewell Dinner', description: 'Day at your leisure — beach, spa or explore. Farewell dinner at a clifftop restaurant overlooking the sea.' },
      { day: 7, title: 'Departure Day', description: 'Morning at leisure. Transfer to Ibiza airport.' },
    ],
    amenities: [
      { icon: '🏨', label: '6 Nights Boutique Hotel' },
      { icon: '🍳', label: 'Daily Breakfast' },
      { icon: '⛵', label: 'Yacht Day Trip' },
      { icon: '🚤', label: 'Private Boat Coves Tour' },
      { icon: '🚗', label: 'All Transfers' },
      { icon: '🏖️', label: 'Private Beach Access' },
      { icon: '🍷', label: 'Farewell Dinner' },
      { icon: '📍', label: 'Trip Coordinator' },
    ],
    included: [
      '6 nights in a 4-star boutique hotel in Ibiza Town',
      'Daily breakfast',
      'Private airport transfers',
      'Yacht day trip to Formentera',
      'Private boat tour to hidden coves',
      'Farewell dinner',
      'Dedicated trip coordinator',
    ],
    notIncluded: [
      'International flights',
      'Travel insurance',
      'Lunch and dinner (unless specified)',
      'Personal nightlife expenses',
      'Tips',
    ],
    departures: [
      { startDate: '2026-05-18', endDate: '2026-05-24', label: '18 May – 24 May 2026' },
      { startDate: '2026-09-07', endDate: '2026-09-13', label: '7 Sep – 13 Sep 2026' },
    ],
  },
  {
    name: 'Dubai',
    country: 'UAE',
    region: 'Middle East',
    slug: 'dubai',
    price: 3200,
    priceLabel: 'From $3,200',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80',
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
      'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=800&q=80',
    ],
    nights: 6,
    days: 7,
    stars: 5,
    hotelLabel: '5-Star Luxury Resort',
    perks: ['Desert safari experience', 'Rooftop dining', 'Private transfers'],
    description: 'Futuristic skylines, golden deserts and world-class experiences in the city of superlatives.',
    overview: 'Dubai operates on a different level. The world\'s tallest building, the most luxurious hotels, and a desert that stretches to the horizon — this 7-day trip takes you through all of it. Designed for high-performance travellers who expect the extraordinary as standard, every day in Dubai is a new benchmark for what\'s possible.',
    itinerary: [
      { day: 1, title: 'Arrival — Check into 5-Star Resort', description: 'Private luxury transfer from Dubai International. Check into your 5-star resort. Welcome drinks at the rooftop bar.' },
      { day: 2, title: 'Downtown Dubai & Burj Khalifa', description: 'Visit the iconic Burj Khalifa observation deck. Explore Dubai Mall and the Dubai Fountain show at sunset.' },
      { day: 3, title: 'Desert Safari & Bedouin Camp', description: 'Afternoon dune bashing in the Hatta Desert. Sunset camel ride. Traditional Bedouin dinner under the stars.' },
      { day: 4, title: 'Dubai Marina & Palm Jumeirah', description: 'Morning yacht cruise around Palm Jumeirah. Lunch at Atlantis The Palm. Afternoon at Aquaventure Waterpark.' },
      { day: 5, title: 'Old Dubai — Gold Souk & Spice Souk', description: 'Explore the historic Al Fahidi district. Abra water taxi across Dubai Creek. Gold Souk and Spice Souk.' },
      { day: 6, title: 'Sky-High Experiences & Farewell Dinner', description: 'Morning at leisure — beach or spa. Farewell dinner at a Burj Al Arab-view restaurant.' },
      { day: 7, title: 'Departure Day', description: 'Private luxury transfer to Dubai International Airport.' },
    ],
    amenities: [
      { icon: '🏨', label: '6 Nights 5-Star Resort' },
      { icon: '🍳', label: 'Daily Breakfast' },
      { icon: '🚗', label: 'Luxury Transfers' },
      { icon: '🐪', label: 'Desert Safari' },
      { icon: '⛵', label: 'Palm Yacht Cruise' },
      { icon: '🗼', label: 'Burj Khalifa Access' },
      { icon: '🍽️', label: 'Farewell Rooftop Dinner' },
      { icon: '📍', label: 'Trip Coordinator' },
    ],
    included: [
      '6 nights at a 5-star resort',
      'Daily breakfast',
      'Private luxury airport transfers',
      'Desert safari with Bedouin dinner',
      'Palm Jumeirah yacht cruise',
      'Burj Khalifa observation deck',
      'Farewell rooftop dinner',
      'All entry fees',
      'Dedicated trip coordinator',
    ],
    notIncluded: [
      'International flights',
      'Travel insurance',
      'Visa fees',
      'Alcoholic beverages',
      'Personal shopping',
      'Tips',
    ],
    departures: [
      { startDate: '2026-02-09', endDate: '2026-02-15', label: '9 Feb – 15 Feb 2026' },
      { startDate: '2026-11-02', endDate: '2026-11-08', label: '2 Nov – 8 Nov 2026' },
    ],
  },
  {
    name: 'Santorini',
    country: 'Greece',
    region: 'Europe',
    slug: 'santorini',
    price: 2900,
    priceLabel: 'From $2,900',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80',
      'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80',
      'https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?w=800&q=80',
    ],
    nights: 7,
    days: 8,
    stars: 5,
    hotelLabel: '5-Star Clifftop Suite',
    perks: ['Caldera view rooms', 'Sunset sailing cruise', 'Wine tasting experience'],
    description: 'Iconic white-washed architecture, volcanic beaches and breathtaking sunsets over the Aegean Sea.',
    overview: 'Santorini is one of those places that stops you mid-breath. Perched on the rim of a volcanic caldera, its white-washed villages and electric-blue domes are unlike anything on earth. This 8-day trip takes you beyond the postcard — sailing to volcanic hot springs, tasting indigenous wines grown in volcanic soil, and watching sunsets from Oia that will change your definition of beautiful.',
    itinerary: [
      { day: 1, title: 'Arrival in Santorini — Oia Welcome', description: 'Ferry or flight transfer to Santorini. Check-in to clifftop suite. Evening walk through Oia village.' },
      { day: 2, title: 'Fira, Blue Domes & Caldera Walk', description: 'Explore the capital Fira. Walk the famous caldera path to Imerovigli. Sunset cocktails overlooking the volcano.' },
      { day: 3, title: 'Volcano & Hot Springs Sailing Tour', description: 'Full day catamaran sailing to the volcanic island. Swim in natural hot springs. Snorkel at Red Beach.' },
      { day: 4, title: 'Akrotiri Archaeological Site & Wine Trail', description: 'Visit the Minoan ruins of Akrotiri. Afternoon wine tasting at Santo Wines and Vassaltis Vineyards.' },
      { day: 5, title: 'Black Beach & Perissa Village', description: 'Morning at the dramatic Perissa Black Beach. Explore the traditional village of Pyrgos.' },
      { day: 6, title: 'Oia Blue Domes & Photography Morning', description: 'Early morning golden hour walk through Oia. Afternoon spa treatment. Farewell sunset dinner.' },
      { day: 7, title: 'Free Day — Kamari or Relaxation', description: 'Day at your leisure. Final evening at your favourite Santorini spot.' },
      { day: 8, title: 'Departure Day', description: 'Transfer to Santorini airport or port.' },
    ],
    amenities: [
      { icon: '🏨', label: '7 Nights Clifftop Suite' },
      { icon: '🍳', label: 'Daily Breakfast' },
      { icon: '⛵', label: 'Sunset Sailing Cruise' },
      { icon: '🍷', label: 'Wine Tasting Experience' },
      { icon: '🌋', label: 'Volcano Tour' },
      { icon: '🚗', label: 'All Transfers' },
      { icon: '🍽️', label: 'Farewell Dinner' },
      { icon: '📍', label: 'Trip Coordinator' },
    ],
    included: [
      '7 nights in a 5-star clifftop suite with caldera view',
      'Daily breakfast',
      'All island transfers',
      'Full-day catamaran sailing trip',
      'Wine tasting at two vineyards',
      'Akrotiri archaeological site entry',
      'Farewell dinner',
      'Dedicated trip coordinator',
    ],
    notIncluded: [
      'International flights',
      'Travel insurance',
      'Lunch and dinner (unless specified)',
      'Personal expenses',
      'Tips',
    ],
    departures: [
      { startDate: '2026-05-04', endDate: '2026-05-11', label: '4 May – 11 May 2026' },
      { startDate: '2026-09-21', endDate: '2026-09-28', label: '21 Sep – 28 Sep 2026' },
    ],
  },
  {
    name: 'Lisbon',
    country: 'Portugal',
    region: 'Europe',
    slug: 'lisbon',
    price: 2300,
    priceLabel: 'From $2,300',
    image: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1558370781-d6196949e317?w=800&q=80',
      'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80',
      'https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=800&q=80',
    ],
    nights: 5,
    days: 6,
    stars: 4,
    hotelLabel: '4-Star Heritage Hotel',
    perks: ['Private food tour', 'Day trip to Sintra', 'Airport pickup'],
    description: 'Sunlit cobbled streets, world-class cuisine and a soulful energy unlike anywhere else in Europe.',
    overview: 'Lisbon is Europe\'s most underrated capital — and those who\'ve been there know it. Tram rides through ancient neighbourhoods, the mournful beauty of Fado music, the best pastéis de nata you\'ll ever taste. This 6-day trip gets under the skin of a city that takes hold of you and never quite lets go.',
    itinerary: [
      { day: 1, title: 'Arrival — Alfama & First Night Fado', description: 'Airport pickup. Check in to heritage hotel in Chiado. Evening in Alfama with live Fado dinner.' },
      { day: 2, title: 'Bairro Alto, LX Factory & Belém', description: 'Morning food tour through Bairro Alto. Afternoon at LX Factory and the Tower of Belém.' },
      { day: 3, title: 'Day Trip to Sintra & Cascais', description: 'Morning at Pena Palace in Sintra. Afternoon in the coastal town of Cascais. Sunset over the Atlantic.' },
      { day: 4, title: 'Mouraria, Tram 28 & Miradouros', description: 'Ride the iconic Tram 28 through Lisbon\'s historic hills. Visit the city\'s best viewpoints (miradouros) at golden hour.' },
      { day: 5, title: 'Private Food & Wine Tour', description: 'Curated private food tour — petiscos, ginjinha, local wine and the best pastel de nata in the city. Farewell dinner.' },
      { day: 6, title: 'Departure Day', description: 'Morning at leisure. Transfer to Lisbon airport.' },
    ],
    amenities: [
      { icon: '🏨', label: '5 Nights Heritage Hotel' },
      { icon: '🍳', label: 'Daily Breakfast' },
      { icon: '🍷', label: 'Private Food & Wine Tour' },
      { icon: '🏰', label: 'Sintra Day Trip' },
      { icon: '🚗', label: 'Airport Transfers' },
      { icon: '🎵', label: 'Fado Dinner' },
      { icon: '🍽️', label: 'Farewell Dinner' },
      { icon: '📍', label: 'Trip Coordinator' },
    ],
    included: [
      '5 nights at a 4-star heritage hotel in central Lisbon',
      'Daily breakfast',
      'Private airport transfers',
      'Day trip to Sintra and Cascais',
      'Private food and wine tour',
      'Fado dinner on arrival night',
      'Farewell dinner',
      'Dedicated trip coordinator',
    ],
    notIncluded: [
      'International flights',
      'Travel insurance',
      'Lunch and dinner (unless specified)',
      'Museum entry fees',
      'Personal expenses',
      'Tips',
    ],
    departures: [
      { startDate: '2026-04-13', endDate: '2026-04-18', label: '13 Apr – 18 Apr 2026' },
      { startDate: '2026-10-05', endDate: '2026-10-10', label: '5 Oct – 10 Oct 2026' },
    ],
  },
  {
    name: 'Morocco',
    country: 'Morocco',
    region: 'Africa',
    slug: 'morocco',
    price: 2100,
    priceLabel: 'From $2,100',
    image: 'https://images.unsplash.com/photo-1569383746724-6f1b882b8f46?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    galleryImages: [
      'https://images.unsplash.com/photo-1569383746724-6f1b882b8f46?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1597212618440-806262de4f0b?w=800&q=80',
      'https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?w=800&q=80',
    ],
    nights: 7,
    days: 8,
    stars: 4,
    hotelLabel: '4-Star Riad Stay',
    perks: ['Sahara desert overnight', 'Souk guided tour', 'All meals included'],
    description: 'Ancient medinas, sweeping desert dunes and vivid souks — a sensory adventure unlike any other.',
    overview: 'Morocco is the most sensory destination on earth. The smell of spices in the souk, the call to prayer echoing across rooftops, the silence of the Sahara at night — this 8-day journey takes you from the labyrinthine medinas of Marrakech to the edge of the Sahara Desert and back. You\'ll stay in authentic riads, sleep under the stars in the desert, and leave wondering why you didn\'t come sooner.',
    itinerary: [
      { day: 1, title: 'Arrival in Marrakech — Riad Check-in', description: 'Airport transfer to your riad in the medina. Evening walk through Djemaa el-Fna square.' },
      { day: 2, title: 'Marrakech Medina & Souk Tour', description: 'Guided walking tour through the medina. Bahia Palace, Medersa Ben Youssef, and the iconic souks.' },
      { day: 3, title: 'Day Trip to Atlas Mountains', description: 'Drive into the High Atlas. Hike through Berber villages. Lunch with a local family. Views of the Saharan plateau.' },
      { day: 4, title: 'Ait Benhaddou & Drive to the Desert', description: 'UNESCO-listed Ait Benhaddou kasbah. Drive through the Valley of Roses toward Merzouga and the dunes.' },
      { day: 5, title: 'Sahara Desert — Camel Trek & Overnight Camp', description: 'Sunset camel trek to your luxury desert camp. Dinner under a sky full of stars. Sleep in the Sahara.' },
      { day: 6, title: 'Sunrise in the Dunes & Return Journey', description: 'Watch the desert sunrise. Return drive through Todra Gorge. Overnight in a mountain riad.' },
      { day: 7, title: 'Essaouira — The Blue Ocean City', description: 'Drive to the windswept coastal city of Essaouira. Explore the ramparts, fishing harbour and medina.' },
      { day: 8, title: 'Return to Marrakech & Departure', description: 'Return transfer to Marrakech Menara Airport.' },
    ],
    amenities: [
      { icon: '🏨', label: '7 Nights Riad Stay' },
      { icon: '🍽️', label: 'All Meals Included' },
      { icon: '🐪', label: 'Sahara Camel Trek' },
      { icon: '⛺', label: 'Desert Camp Overnight' },
      { icon: '🚗', label: 'All Transfers' },
      { icon: '🧭', label: 'Expert Local Guide' },
      { icon: '🏰', label: 'Ait Benhaddou Visit' },
      { icon: '📍', label: 'Trip Coordinator' },
    ],
    included: [
      '7 nights in authentic riads and desert camp',
      'All meals throughout the trip',
      'All transfers and transport',
      'Sahara camel trek and luxury desert camp',
      'Guided medina tour in Marrakech',
      'Atlas Mountains day trip',
      'Ait Benhaddou entry',
      'Essaouira day visit',
      'Dedicated trip coordinator',
    ],
    notIncluded: [
      'International flights',
      'Travel insurance',
      'Visa fees',
      'Alcoholic beverages',
      'Personal shopping',
      'Tips for guides and drivers',
    ],
    departures: [
      { startDate: '2026-03-16', endDate: '2026-03-23', label: '16 Mar – 23 Mar 2026' },
      { startDate: '2026-10-19', endDate: '2026-10-26', label: '19 Oct – 26 Oct 2026' },
    ],
  },
  {
    name: 'Kyoto',
    country: 'Japan',
    region: 'Asia',
    slug: 'kyoto',
    price: 2700,
    priceLabel: 'From $2,700',
    image: 'https://images.unsplash.com/photo-1578469645742-46cae010e5d4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    galleryImages: [
      'https://images.unsplash.com/photo-1578469645742-46cae010e5d4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1490761668535-35497054945e?w=800&q=80',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80',
    ],
    nights: 6,
    days: 7,
    stars: 5,
    hotelLabel: '5-Star Ryokan Experience',
    perks: ['Traditional tea ceremony', 'Bamboo forest private tour', 'Kimono experience'],
    description: 'Ancient temples, bamboo forests and traditional tea ceremonies in Japan\'s spiritual heartland.',
    overview: 'Kyoto is where Japan\'s soul lives. Over a thousand temples, perfectly raked zen gardens, geishas gliding through lamplight — this 7-day journey through Japan\'s ancient capital is unlike anywhere else on earth. You\'ll stay in a traditional ryokan, experience an authentic tea ceremony, walk through the Arashiyama bamboo grove at dawn, and leave carrying a profound sense of calm you won\'t find anywhere else.',
    itinerary: [
      { day: 1, title: 'Arrival in Kyoto — Ryokan Check-in', description: 'Bullet train from Osaka or Tokyo. Check in to your traditional ryokan. Kimono fitting and evening kaiseki dinner.' },
      { day: 2, title: 'Fushimi Inari & Gion District', description: 'Early morning hike through the thousand torii gates of Fushimi Inari. Afternoon exploring Gion — Kyoto\'s geisha district.' },
      { day: 3, title: 'Arashiyama Bamboo Grove & Temples', description: 'Dawn walk through the bamboo grove before the crowds arrive. Tenryu-ji zen garden. Monkey Park Iwatayama.' },
      { day: 4, title: 'Traditional Tea Ceremony & Nishiki Market', description: 'Private tea ceremony experience with a tea master. Afternoon exploring Nishiki Market — Kyoto\'s kitchen.' },
      { day: 5, title: 'Day Trip to Nara', description: 'Visit Nara — home of friendly free-roaming deer and the giant Todai-ji Buddha. Return to Kyoto for evening.' },
      { day: 6, title: 'Kinkaku-ji, Ryoan-ji & Farewell Kaiseki', description: 'The Golden Pavilion at sunrise. Ryoan-ji rock garden. Farewell multi-course kaiseki dinner.' },
      { day: 7, title: 'Departure Day', description: 'Morning at leisure. Bullet train or transfer to Osaka airport.' },
    ],
    amenities: [
      { icon: '🏨', label: '6 Nights Ryokan Stay' },
      { icon: '🍱', label: 'Daily Breakfast & Dinners' },
      { icon: '🎎', label: 'Kimono Experience' },
      { icon: '🍵', label: 'Private Tea Ceremony' },
      { icon: '🎋', label: 'Bamboo Grove Private Tour' },
      { icon: '🚄', label: 'Bullet Train Transfers' },
      { icon: '🦌', label: 'Nara Day Trip' },
      { icon: '📍', label: 'Trip Coordinator' },
    ],
    included: [
      '6 nights in a 5-star traditional ryokan',
      'Daily breakfast and farewell kaiseki dinner',
      'All bullet train transfers',
      'Private tea ceremony experience',
      'Kimono rental and dressing',
      'Nara day trip with guide',
      'Bamboo grove private morning tour',
      'All entry fees',
      'Dedicated trip coordinator',
    ],
    notIncluded: [
      'International flights',
      'Travel insurance',
      'Lunch (unless specified)',
      'Personal shopping',
      'Japan Rail Pass',
      'Tips for guides',
    ],
    departures: [
      { startDate: '2026-04-06', endDate: '2026-04-12', label: '6 Apr – 12 Apr 2026' },
      { startDate: '2026-11-09', endDate: '2026-11-15', label: '9 Nov – 15 Nov 2026' },
    ],
  },
]

export const regions = ['All', 'Asia', 'Europe', 'Middle East', 'Africa'] as const

export const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $2,500', min: 0, max: 2499 },
  { label: '$2,500 – $3,000', min: 2500, max: 3000 },
  { label: '$3,000+', min: 3001, max: Infinity },
] as const

export const faq = [
  {
    question: 'How do I book a trip?',
    answer: 'Simply fill in the enquiry form on any trip page or click "Book Now" anywhere on the site. Our team will get back to you within 24 hours to confirm your spot and walk you through next steps.',
  },
  {
    question: 'What is the group size?',
    answer: 'Every Navaro trip is limited to a maximum of 25 travellers. This keeps the experience intimate, social and far removed from the mass-market tour group experience.',
  },
  {
    question: 'Are these trips suitable for first-time solo travellers?',
    answer: 'Absolutely. In fact, many of our travellers are joining their first solo trip with Navaro. We handle everything — you just show up. Our trip coordinators are there the entire time.',
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'We offer flexible cancellation up to 60 days before departure for a full refund. Between 30–60 days, a 50% credit is issued. Within 30 days, we recommend travel insurance to cover unexpected changes.',
  },
] 