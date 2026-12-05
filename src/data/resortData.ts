export interface CottageTier {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  pricePerNight: number;
  extraMattressFee: number;
  areaSqFt: number;
  capacityLabel: string;
  minGuests: number;
  maxGuests: number;
  bedConfig: string;
  viewType: string;
  images: string[];
  amenities: string[];
  floorPlan: {
    zone: string;
    dimensions: string;
    detail: string;
  }[];
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Cottages' | 'Interiors' | 'Kerala Dining' | 'Experiences';
  image: string;
  caption: string;
  archSpec: string;
  lightingNote: string;
  verifiedTag: string;
}

export interface GuestReview {
  id: string;
  guestName: string;
  city: string;
  travelerType: 'Family Getaway' | 'Couples Retreat' | 'Workcation';
  stayDate: string;
  cottageStayed: string;
  rating: number;
  highlight: string;
  quote: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'On-Property' | 'Excursion Add-On';
  duration: string;
  timing: string;
  pricePerGuest: number;
  priceLabel: string;
  image: string;
  description: string;
  includes: string[];
}

export interface NearbyAttraction {
  id: string;
  name: string;
  rating: number;
  type: string;
  elevationOrArea: string;
  description: string;
  highlights: string[];
  practicalNote?: string;
  bookableAddonId?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const formatINR = (amount: number): string => {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
};

export const COTTAGES: CottageTier[] = [
  {
    id: 'misty-tea-cottage',
    name: 'Misty Tea-View Teak Cottage',
    shortName: 'Misty Tea-View Cottage',
    tagline: 'Intimate teakwood sanctuary perched above emerald tea terraces.',
    pricePerNight: 9500,
    extraMattressFee: 1800,
    areaSqFt: 650,
    capacityLabel: '2 Guests',
    minGuests: 1,
    maxGuests: 3,
    bedConfig: '1 Hand-Carved King Teak Bed',
    viewType: 'Panoramic Munnar Tea Valley',
    images: [
      '/images/gallery-1-veranda.jpg',
      '/images/gallery-2-bedroom.jpg',
      '/images/gallery-6-tea-trail.jpg',
    ],
    amenities: [
      'Includes Breakfast & Evening Chai and Snacks',
      'Elevated Wooden Sit-Out Veranda',
      'Brass Nilavilakku & Warm Amber Lighting',
      'Room Heater & Thermal Bedding',
      'High-Speed Fiber Wi-Fi (120 Mbps)',
      'Rain Shower & Herbal Bath Amenities',
    ],
    floorPlan: [
      { zone: 'Main Sleeping Sanctuary', dimensions: '20 ft × 18 ft', detail: 'King teak bed, writing desk, valley-facing glass' },
      { zone: 'Cantilevered Veranda', dimensions: '16 ft × 8 ft', detail: 'Teak lounge chairs & brass lantern' },
      { zone: 'Stone & Teak Bath', dimensions: '12 ft × 9 ft', detail: 'Heated towel rail, rain shower' },
    ],
    highlights: ['Includes Breakfast & Evening Chai', 'Complimentary Welcome Herbal Drink'],
  },
  {
    id: 'evergreen-lodge',
    name: 'Evergreen Pine & Teak Family Lodge — Munnar Estates',
    shortName: 'Evergreen Pine & Teak Family Lodge',
    tagline: 'Signature two-bay highland lodge with glowing hearth & wrap-around veranda.',
    pricePerNight: 9500,
    extraMattressFee: 2000,
    areaSqFt: 1150,
    capacityLabel: '2–5 Guests',
    minGuests: 2,
    maxGuests: 5,
    bedConfig: '1 King Bedroom + 1 Twin Loft / Living Daybed',
    viewType: 'Misty Pine Ridge & Tea Estates',
    images: [
      '/images/hero-cottage.jpg',
      '/images/gallery-2-bedroom.jpg',
      '/images/gallery-5-bonfire-deck.jpg',
    ],
    amenities: [
      'Includes Breakfast & Evening Chai and Snacks',
      'Wrap-Around Elevated Teak Veranda',
      'Indoor Fireplace & Dual Room Heaters',
      'Floor-to-Ceiling Valley Glass Windows',
      'Dedicated Workcation Nook (150 Mbps Wi-Fi)',
      'Full Power Backup & Private Parking',
    ],
    floorPlan: [
      { zone: 'Primary Teak Suite', dimensions: '22 ft × 18 ft', detail: 'King canopy bed, exposed rafters, forest glass' },
      { zone: 'Hearth Living Lounge', dimensions: '20 ft × 16 ft', detail: 'Convertible daybed, fireplace, dining table' },
      { zone: 'Wrap-Around Sit-Out', dimensions: '28 ft × 8 ft', detail: '270° misty ridge views & morning tea deck' },
    ],
    highlights: ['Includes Breakfast & Evening Chai', 'Complimentary Twilight Bonfire'],
  },
  {
    id: 'royal-courtyard-villa',
    name: 'Royal Laterite Courtyard Pool Villa',
    shortName: 'Royal Courtyard Pool Villa',
    tagline: 'Heritage Kerala Nalukettu-inspired villa with heated plunge pool & courtyard bath.',
    pricePerNight: 16500,
    extraMattressFee: 2500,
    areaSqFt: 1600,
    capacityLabel: '2–4 Guests',
    minGuests: 2,
    maxGuests: 4,
    bedConfig: '1 Master Heritage Suite + 1 Private Study Lounge',
    viewType: 'Uninterrupted Shola Forest & Valley Mist',
    images: [
      '/images/villa-pool.jpg',
      '/images/gallery-3-courtyard-bath.jpg',
      '/images/gallery-4-sadhya-dining.jpg',
    ],
    amenities: [
      'Includes Breakfast & Evening Chai and Snacks',
      'Private Heated Infinity Plunge Pool (32°C)',
      'Open-Sky Laterite Stone Courtyard Bath',
      '24/7 Dedicated Estate Butler Service',
      'In-Villa Private Kerala Sadhya Setup',
      'Complimentary Chauffeur Estate Transfer',
    ],
    floorPlan: [
      { zone: 'Master Heritage Chamber', dimensions: '24 ft × 20 ft', detail: 'Four-poster Malabar teak bed, glass corner' },
      { zone: 'Open-Sky Courtyard Bath', dimensions: '16 ft × 14 ft', detail: 'Hand-carved stone soaking tub & brass lamps' },
      { zone: 'Heated Plunge Deck', dimensions: '24 ft × 12 ft', detail: 'Temperature-controlled pool overlooking mist' },
    ],
    highlights: ['Private Heated Plunge Pool', 'Includes Breakfast & Evening Chai'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'misty-veranda',
    title: 'Misty Veranda View',
    category: 'Cottages',
    image: '/images/gallery-1-veranda.jpg',
    caption: 'Elevated carved teakwood sit-out overlooking foggy Munnar tea hills at dawn.',
    archSpec: 'Burma-reclaimed teak decking • 1,600m elevation valley aspect',
    lightingNote: 'Misty Dawn (6:15 AM) • Warm brass hurricane lantern',
    verifiedTag: 'Verified Guest Photo • Oct 2026',
  },
  {
    id: 'teakwood-bedroom',
    title: 'Teakwood Bedroom Sanctuary',
    category: 'Interiors',
    image: '/images/gallery-2-bedroom.jpg',
    caption: 'Heritage teak beams, warm amber bedside lamps, and forest-facing glass.',
    archSpec: 'Sloped Mangalore-tile insulated roof • Double-glazed acoustic glass',
    lightingNote: 'Blue Hour Dusk (6:30 PM) • 2700K amber tungsten glow',
    verifiedTag: 'Verified Property Capture • Nov 2026',
  },
  {
    id: 'courtyard-bath',
    title: 'Open-Sky Courtyard Bath',
    category: 'Interiors',
    image: '/images/gallery-3-courtyard-bath.jpg',
    caption: 'Hand-dressed laterite stone courtyard with sunken soaking tub and brass nilavilakku.',
    archSpec: 'Kerala red laterite masonry • Heated granite soaking vessel',
    lightingNote: 'Twilight Mist • Traditional brass oil lamp illumination',
    verifiedTag: 'Verified Guest Photo • Sep 2026',
  },
  {
    id: 'sadhya-dining',
    title: 'Kerala Sadhya & Estate Dining',
    category: 'Kerala Dining',
    image: '/images/gallery-4-sadhya-dining.jpg',
    caption: 'Traditional banana-leaf feast and brass filter coffee under warm pendant lights.',
    archSpec: 'Estate-grown spices • Single-origin Kannan Devan filter brew',
    lightingNote: 'Evening Service • Warm amber pendant & misty glass backdrop',
    verifiedTag: 'Verified Culinary Capture • Nov 2026',
  },
  {
    id: 'bonfire-deck',
    title: 'Evening Bonfire Deck',
    category: 'Experiences',
    image: '/images/gallery-5-bonfire-deck.jpg',
    caption: 'Elevated timber deck firepit against deep blue twilight mist and pine ridges.',
    archSpec: 'Basalt stone firepit • Complimentary 7:00 PM–9:30 PM nightly',
    lightingNote: 'Blue Hour (7:15 PM) • Natural firelight & cottage glow',
    verifiedTag: 'Verified Guest Photo • Oct 2026',
  },
  {
    id: 'tea-trail',
    title: 'Estate Tea Trail',
    category: 'Experiences',
    image: '/images/gallery-6-tea-trail.jpg',
    caption: 'Guided dawn walk through misty emerald tea plantations with our resident naturalist.',
    archSpec: '42-acre private organic tea & cardamom estate',
    lightingNote: 'Misty Dawn (6:30 AM) • Cool highland fog & emerald greens',
    verifiedTag: 'Verified Guest Photo • Nov 2026',
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    guestName: 'Ananya & Karthik Menon',
    city: 'Bengaluru',
    travelerType: 'Family Getaway',
    stayDate: 'November 2026',
    cottageStayed: 'Evergreen Pine & Teak Family Lodge',
    rating: 5.0,
    highlight: 'Warm bonfire evenings & spotless teak interiors',
    quote:
      'We drove from Bengaluru via NH 85 and arrived right at dusk. Seeing the cottage glowing amber through the Munnar mist felt surreal. Our parents loved the banana-leaf Sadhya and the room stayed cozy even at 11°C.',
  },
  {
    id: 'rev-2',
    guestName: 'Rohan & Meera Nair',
    city: 'Kochi',
    travelerType: 'Couples Retreat',
    stayDate: 'October 2026',
    cottageStayed: 'Royal Laterite Courtyard Pool Villa',
    rating: 4.9,
    highlight: 'Open-sky laterite bath & heated plunge pool',
    quote:
      'The contrast between the cool mist rolling over the tea hills and the warm heated pool is unmatched in Munnar. The concierge arranged a private sunrise tea tasting that made our anniversary unforgettable.',
  },
  {
    id: 'rev-3',
    guestName: 'Siddharth Iyer',
    city: 'Chennai',
    travelerType: 'Workcation',
    stayDate: 'October 2026',
    cottageStayed: 'Misty Tea-View Teak Cottage',
    rating: 4.8,
    highlight: '120+ Mbps Wi-Fi & peaceful veranda desk',
    quote:
      'Worked remotely for five days without a single Zoom drop, even during afternoon mist showers. Power backup kicked in seamlessly, and having fresh Munnar filter coffee delivered to the veranda at 4 PM was pure bliss.',
  },
  {
    id: 'rev-4',
    guestName: 'Dr. Priya & Arvind Krishnan',
    city: 'Hyderabad',
    travelerType: 'Family Getaway',
    stayDate: 'September 2026',
    cottageStayed: 'Evergreen Pine & Teak Family Lodge',
    rating: 4.9,
    highlight: '24/7 local host care & seamless check-in',
    quote:
      'Everything matched the photos—no exaggerated filters. The staff helped us plan an early-morning Eravikulam visit and packed warm cardamom tea for the drive.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'sunrise-tea-tasting',
    title: 'Sunrise Tea Tasting & Estate Walk',
    subtitle: 'Orthodox & white tea curation across cardamom & tea slopes',
    category: 'On-Property',
    duration: '2.5 Hours',
    timing: '6:30 AM – 9:00 AM',
    pricePerGuest: 1500,
    priceLabel: '₹1,500 / guest',
    image: '/images/gallery-6-tea-trail.jpg',
    description:
      'Guided walk through misty cardamom and tea slopes followed by orthodox and white tea tastings with our resident estate tea master.',
    includes: ['Guided cardamom & tea slope walk', 'Orthodox & white tea tasting flight', '250g estate tea tin'],
  },
  {
    id: 'ayurveda-abhyangam',
    title: 'Traditional Ayurvedic Abhyanga & Steam',
    subtitle: 'Evening warm herbal oil therapies for cool highland weather',
    category: 'On-Property',
    duration: '90 Mins',
    timing: '4:30 PM – 8:00 PM',
    pricePerGuest: 3500,
    priceLabel: '₹3,500 / guest',
    image: '/images/ayurveda-spa.jpg',
    description:
      'Evening warm herbal oil therapies tailored for cool highland weather, performed by certified Kerala therapists in our misty teakwood pavilion.',
    includes: ['Warm herbalized Abhyanga massage', 'Eucalyptus steam chamber', 'Spiced ginger-tulsi kashayam'],
  },
  {
    id: 'sadhya-cooking-session',
    title: 'Kerala Sadhya & Spice Cooking Session',
    subtitle: 'Coastal & high-range spice workshop + banana-leaf feast',
    category: 'On-Property',
    duration: '2.5 Hours',
    timing: '11:30 AM – 2:00 PM',
    pricePerGuest: 2200,
    priceLabel: '₹2,200 / guest',
    image: '/images/gallery-4-sadhya-dining.jpg',
    description:
      'Hands-on coastal and high-range spice workshop with our head chef ending with a traditional banana-leaf feast.',
    includes: ['Cardamom, pepper & curry leaf grinding', 'Hands-on Kerala cooking', 'Traditional banana-leaf Sadhya'],
  },
  {
    id: 'twilight-bonfire-acoustic',
    title: 'Twilight Bonfire & Acoustic Night',
    subtitle: 'Lantern-lit deck gathering with roasted local spices & filter coffee',
    category: 'On-Property',
    duration: '2 Hours',
    timing: '7:00 PM – 9:00 PM',
    pricePerGuest: 900,
    priceLabel: '₹900 / guest',
    image: '/images/gallery-5-bonfire-deck.jpg',
    description:
      'Warm lantern-lit deck gathering with roasted local spices, acoustic guitar melodies, and freshly brewed brass filter coffee under Munnar’s twilight mist.',
    includes: ['Lantern-lit firepit seating', 'Roasted local spice snacks', 'Artisanal filter coffee & live acoustic set'],
  },
  {
    id: 'shola-stargazing-cocoa',
    title: 'Shola Ridge Stargazing & Spiced Cocoa',
    subtitle: 'Guided clear-sky astronomy & warm Idukki cardamom-chocolate',
    category: 'On-Property',
    duration: '1.5 Hours',
    timing: '8:30 PM – 10:00 PM',
    pricePerGuest: 1100,
    priceLabel: '₹1,100 / guest',
    image: '/images/gallery-1-veranda.jpg',
    description:
      'Once the highland mist parts above 1,600m, join our naturalist on the upper tea ridge with a reflector telescope and steaming mugs of Idukki spiced cocoa.',
    includes: ['Telescope night-sky session', 'Warm cardamom-cinnamon cocoa', 'Fleece throws & lantern walk'],
  },
  {
    id: 'kolukkumalai-sunrise-jeep',
    title: '4:30 AM Sunrise Jeep Excursion — Kolukkumalai',
    subtitle: 'Early-morning 4×4 safari above the clouds & 1930s tea factory',
    category: 'Excursion Add-On',
    duration: '4.5 Hours',
    timing: '4:30 AM – 9:00 AM',
    pricePerGuest: 2800,
    priceLabel: '₹2,800 / guest',
    image: '/images/gallery-1-veranda.jpg',
    description:
      'Bookable off-road 4×4 jeep safari to Kolukkumalai Tea Estate (~8,000 ft near Suryanelli) for sunrise above the clouds, historic 1930s tea factory tour, and fresh orthodox tea.',
    includes: ['Private 4×4 off-road jeep transfer', '1930s heritage tea factory tour', 'Hot orthodox tea & breakfast pack'],
  },
];

export const NEARBY_ATTRACTIONS: NearbyAttraction[] = [
  {
    id: 'kolukkumalai',
    name: 'Kolukkumalai Tea Estate',
    rating: 4.5,
    type: 'Tourist attraction',
    elevationOrArea: '~8,000 ft • Near Suryanelli',
    description:
      'Kolukkumalai Tea Estate is an iconic high-altitude plantation near Suryanelli, situated around 8,000 feet above sea level.',
    highlights: [
      'Early-morning off-road jeep safaris for sunrise above the clouds',
      'Tours of a historic 1930s tea factory',
      'Fresh orthodox tea tastings',
    ],
    practicalNote: 'Book as a "4:30 AM Sunrise Jeep Excursion" add-on directly at checkout.',
    bookableAddonId: 'kolukkumalai-sunrise-jeep',
  },
  {
    id: 'eravikulam',
    name: 'Eravikulam National Park',
    rating: 4.3,
    type: 'National park',
    elevationOrArea: 'Kannan Devan Hills • 22 mins away',
    description:
      'Eravikulam National Park is a protected rolling-grassland sanctuary in the Kannan Devan Hills known for sweeping mountain vistas and wildlife.',
    highlights: [
      'Sightings of the endangered Nilgiri Tahr',
      'Scenic park shuttle rides up the ridge',
      'Seasonal Neelakurinji blooms',
    ],
    practicalNote:
      'Open daily from 7:00 AM to 4:00 PM; we advise guests to pre-book entry slots online during peak weekends.',
  },
  {
    id: 'mattupetty',
    name: 'Mattupetty Dam',
    rating: 4.2,
    type: 'Tourist attraction',
    elevationOrArea: '~1,700m elevation • 25 mins away',
    description:
      'Mattupetty Dam sits at roughly 1,700 meters elevation and offers calm lakeside scenery framed by forested hills.',
    highlights: [
      'Speedboat and pedal-boat rides on the reservoir',
      'Photography walks along the misty shoreline',
      'Occasional elephant sightings near surrounding waterholes',
    ],
  },
  {
    id: 'attukad',
    name: 'Attukad Waterfalls',
    rating: 4.2,
    type: 'Tourist attraction',
    elevationOrArea: 'Between Munnar Town & Pallivasal • 12 mins away',
    description:
      'Attukad Waterfalls cascades down rocky jungle hills between Munnar town and Pallivasal.',
    highlights: [
      'Short forest trails through lush ravine flora',
      'Misty viewpoint bridges overlooking the falls',
      'Roadside stalls serving hot cardamom tea',
    ],
  },
  {
    id: 'lockhart-gap',
    name: 'Lockhart Gap View',
    rating: 4.7,
    type: 'Tourist attraction',
    elevationOrArea: 'Gap Road • 30 mins away',
    description:
      'Lockhart Gap View along Gap Road provides dramatic valley vistas and golden-hour cloud inversions overlooking tea estates.',
    highlights: [
      'Sunset photography & golden-hour cloud inversions',
      'Brisk mountain air across the eastern ridge',
      'Light ridge trekking trails',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What is included in the ₹9,500 / night cottage tariff?',
    answer:
      'Your nightly rate of ₹9,500 + 18% GST includes freshly prepared Kerala & continental breakfast, evening Munnar chai with local snacks, high-speed fiber Wi-Fi, and covered on-site parking.',
  },
  {
    question: 'What are the road conditions via NH 85 and is parking safe?',
    answer:
      'NH 85 from Kochi/Thrissur through Neriamangalam and Adimali is a well-paved scenic hill highway (~182 km, ~4 hrs 24 mins, ~₹180 total tolls). WoodNest provides covered, CCTV-monitored on-site parking for all guests.',
  },
  {
    question: 'What documents are required at check-in?',
    answer:
      'In accordance with Indian hospitality regulations, all adult guests must present an original valid Government Photo ID at check-in: Aadhaar Card, Passport, Driving License, or Voter ID (PAN cards are not accepted as address proof).',
  },
  {
    question: 'How is the Wi-Fi and power backup for workcations?',
    answer:
      'Every cottage has dual-band fiber Wi-Fi (120–150 Mbps) backed by an automatic silent DG & inverter power system, ensuring uninterrupted video calls even during Munnar mist and monsoon showers.',
  },
  {
    question: 'What is your cancellation and monsoon travel policy?',
    answer:
      'Direct bookings enjoy free cancellation or date modification up to 7 days prior to check-in. During heavy monsoon alerts (Red Alert in Idukki), we offer 100% penalty-free rescheduling.',
  },
];
