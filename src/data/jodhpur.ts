import type {
  DayPreset,
  FaqItem,
  GalleryPhoto,
  HeroMoment,
  LandmarkItem,
  TestimonialItem,
  TourCategory,
  TourPackage,
  TravelStory,
} from "@/types/tour";

import { withBasePath } from "@/lib/assetPath";

const img = (file: string) => withBasePath(`/images/jodhpur/${file}`);

/**
 * Update these details once with your uncle's real business contact info.
 * Every WhatsApp button, call link, and footer reference reads from here.
 */
export const GUIDE_CONFIG = {
  brandName: "Blue City Trails",
  tagline: "Private Local Tours of Jodhpur & Marwar",
  city: "Jodhpur, Rajasthan, India",
  address: "Old City · Near Ghanta Ghar, Jodhpur, Rajasthan 342001",
  // Replace with your uncle's live WhatsApp number (country code + digits, no +)
  whatsappNumber: "919829000000",
  phoneDisplay: "+91 98290 00000",
  email: "hello@bluecitytrails.in",
  languages: "English · Hindi · Marwari",
  hours: "Daily · 6:00 AM – 9:00 PM IST",
};

export const NAV_LINKS = [
  { href: "#tours", label: "Tours" },
  { href: "#landmarks", label: "Landmarks" },
  { href: "#gallery", label: "Gallery" },
  { href: "#stories", label: "Field Notes" },
  { href: "#faq", label: "FAQ" },
] as const;

export const HERO_DATA = {
  eyebrow: "Local Private Guides · Old City, Jodhpur",
  title: "Walk the Blue City with Someone Who Calls It Home",
  description:
    "Skip rushed group buses and scripted stops. Explore Mehrangarh's sandstone ramparts, cobalt-blue Brahmpuri lanes, hidden stepwells, spice bazaars, and Thar Desert dunes at your own pace with a trusted Jodhpur local.",
  primaryCta: { label: "Explore Curated Tours", href: "#tours" },
  secondaryCta: { label: "Plan a Private Walk", href: "#book" },
  heroImage: {
    src: img("mehrangarh-sunset.webp"),
    alt: "Mehrangarh Fort glowing in golden sunset light above Jodhpur",
  },
  collage: [
    {
      src: img("blue-city-aerial.webp"),
      alt: "Cobalt blue painted houses across Jodhpur Old City",
      caption: "Brahmpuri Blue Lanes",
    },
    {
      src: img("jaswant-thada.webp"),
      alt: "White marble domes of Jaswant Thada against a clear Rajasthani sky",
      caption: "Jaswant Thada",
    },
    {
      src: img("umaid-bhawan-reflection.webp"),
      alt: "Umaid Bhawan Palace reflected in its sandstone garden pool",
      caption: "Umaid Bhawan Palace",
    },
  ],
};

export const STATS_DATA = [
  { value: 10, suffix: "+", label: "Years Guiding in Jodhpur" },
  { value: 5000, suffix: "+", label: "Happy Travelers Hosted" },
  { value: 4.9, suffix: "★", label: "Average Guest Rating", decimals: 1 },
  { value: 100, suffix: "%", label: "Private & Local Led" },
];

export const TOUR_CATEGORIES: { id: TourCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "heritage", label: "Forts" },
  { id: "culture", label: "Blue City" },
  { id: "desert", label: "Desert" },
  { id: "custom", label: "Full Day" },
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: "royal-fort-heritage",
    slug: "royal-fort-heritage",
    title: "Royal Forts & Palaces Trail",
    subtitle: "Mehrangarh, Jaswant Thada & Umaid Bhawan",
    category: "heritage",
    duration: "Half Day · 4.5 hrs",
    groupType: "Private · 1–6 Guests",
    bestTime: "8:30 AM or 2:00 PM",
    priceNote: "Custom private rate · AC car optional",
    image: img("mehrangarh-ridge.webp"),
    imageAlt: "Mehrangarh Fort perched high on a rocky ridge overlooking Jodhpur",
    highlights: [
      "Unrushed storytelling through Mehrangarh's 7 gates & palaces",
      "Quiet marble gardens & acoustic domes at Jaswant Thada",
      "Art-Deco royal museum & courtyard views at Umaid Bhawan",
      "Zero commission traps — 100% honest local guidance",
    ],
    includes: [
      "Licensed English & Hindi-speaking local guide",
      "Hotel pickup coordination in Jodhpur",
      "Bottled water & curated photography vantage points",
    ],
    itinerary: [
      {
        time: "08:30 AM",
        title: "Mehrangarh Fort Ramparts & Palaces",
        detail:
          "Beat the midday heat ascending through Jai Pol and Loha Pol, discovering Sheesh Mahal, Phool Mahal, and historic rampart cannons.",
      },
      {
        time: "10:45 AM",
        title: "Jaswant Thada Marble Cenotaph",
        detail:
          "Walk through translucent Makrana marble carvings with sweeping views back across the fort cliff.",
      },
      {
        time: "11:45 AM",
        title: "Umaid Bhawan Palace Museum",
        detail:
          "Explore vintage royal motorcars, Art-Deco architecture, and the story of Jodhpur's famine-relief palace.",
      },
    ],
  },
  {
    id: "blue-city-stepwell-walk",
    slug: "blue-city-stepwell-walk",
    title: "Blue City & Stepwell Morning Walk",
    subtitle: "Brahmpuri Lanes, Toorji Ka Jhalra & Chai",
    category: "culture",
    duration: "Morning · 3 hrs",
    groupType: "Private Walking · 1–8 Guests",
    bestTime: "7:30 AM (Golden Light)",
    priceNote: "Ideal for photographers & culture lovers",
    image: img("toorji-stepwell.webp"),
    imageAlt: "Golden morning light over Toorji Ka Jhalra stepwell surrounded by blue houses",
    highlights: [
      "Hidden indigo alleys of Navchokiya & Brahmpuri away from crowds",
      "18th-century Toorji Ka Jhalra stepwell in morning light",
      "Meet neighborhood artisans, doorway painters & sweet makers",
      "Authentic Mirchi Vada, Makhaniya Lassi & masala chai stop",
    ],
    includes: [
      "Private Old City walking guide",
      "Street-food tastings from hygienic local favorites",
      "Photography pacing & rooftop panorama stop",
    ],
    itinerary: [
      {
        time: "07:30 AM",
        title: "Navchokiya Blue Lanes",
        detail:
          "Start at sunrise when the narrow indigo alleys glow softly and old-city life wakes up.",
      },
      {
        time: "08:45 AM",
        title: "Toorji Ka Jhalra (Royal Stepwell)",
        detail:
          "Descend the carved red-sandstone geometric steps and learn how desert royalty engineered monsoon water conservation.",
      },
      {
        time: "09:45 AM",
        title: "Ghanta Ghar Chai & Breakfast Tasting",
        detail:
          "Wrap up near the Clock Tower with crisp pyaaz kachori, mirchi vada, and saffron makhaniya lassi.",
      },
    ],
  },
  {
    id: "sardar-market-twilight",
    slug: "sardar-market-twilight",
    title: "Sardar Market Spices & Twilight Tour",
    subtitle: "Ghanta Ghar Bazaar, Textiles & Local Flavors",
    category: "culture",
    duration: "Evening · 3 hrs",
    groupType: "Private Walking · 1–6 Guests",
    bestTime: "4:30 PM – 7:30 PM",
    priceNote: "Zero pushy shopping commissions",
    image: img("sardar-market.webp"),
    imageAlt: "Lantern-lit spice mounds and indigo textiles at Sardar Market near Ghanta Ghar",
    highlights: [
      "Navigate the historic spice, bangle & bandhani textile lanes",
      "Learn how to tell genuine spices & hand-block prints apart",
      "Watch Ghanta Ghar light up against the cobalt evening sky",
      "Optional rooftop dinner recommendation overlooking the fort",
    ],
    includes: [
      "Private local guide & honest price-navigation help",
      "Tea & traditional Rajasthani snack sampling",
      "Curated bazaar map for independent shopping later",
    ],
    itinerary: [
      {
        time: "04:30 PM",
        title: "Ghanta Ghar & Spice Lanes",
        detail:
          "Enter the vibrant courtyard of Sardar Market as lantern light softens the sandstone arches.",
      },
      {
        time: "05:45 PM",
        title: "Bandhani Dyeing & Lac Bangle Artisans",
        detail:
          "Visit family-run workshops practicing centuries-old tie-dye and hand-crafted lac bangle work.",
      },
      {
        time: "06:45 PM",
        title: "Illuminated Fort Rooftop View",
        detail:
          "Finish with masala chai watching Mehrangarh Fort glow gold above the twinkling Blue City.",
      },
    ],
  },
  {
    id: "thar-desert-sunset-safari",
    slug: "thar-desert-sunset-safari",
    title: "Thar Desert & Bishnoi Village Safari",
    subtitle: "Osian Dunes, Rural Craft & Sunset Camel Ride",
    category: "desert",
    duration: "Half Day · 5.5 hrs",
    groupType: "Private 4x4 Jeep · 1–6 Guests",
    bestTime: "2:00 PM – 7:30 PM",
    priceNote: "Includes private jeep & dune sunset",
    image: img("thar-desert-sunset.webp"),
    imageAlt: "Golden Thar Desert dunes at sunset with a guide leading camels along the ridge",
    highlights: [
      "Visit eco-conscious Bishnoi villages, potters & dhurrie weavers",
      "Spot blackbuck antelopes & migratory birds along desert lakes",
      "Private camel ride across wind-rippled golden dunes at sunset",
      "Optional traditional Rajasthani dinner under clear desert stars",
    ],
    includes: [
      "Private 4x4 vehicle with experienced local driver & guide",
      "Village hospitality visit & camel dune ride",
      "Mineral water & sunset chai on the dunes",
    ],
    itinerary: [
      {
        time: "02:00 PM",
        title: "Drive Into Marwar Countryside",
        detail:
          "Leave city traffic behind for quiet desert hamlets and centuries-old Bishnoi wildlife sanctuaries.",
      },
      {
        time: "03:30 PM",
        title: "Potter & Weaver Village Visit",
        detail:
          "Experience traditional wheel pottery and handloom dhurrie weaving with warm local hospitality.",
      },
      {
        time: "05:15 PM",
        title: "Golden Hour Dunes & Camel Ride",
        detail:
          "Ride out onto quiet dunes to watch the Thar horizon turn saffron, crimson, and deep indigo.",
      },
    ],
  },
  {
    id: "grand-jodhpur-full-day",
    slug: "grand-jodhpur-full-day",
    title: "Complete Blue City Private Day",
    subtitle: "Forts, Blue Alleys, Mandore Gardens & Sunset",
    category: "custom",
    duration: "Full Day · 8 hrs",
    groupType: "Private Car + Guide · Custom Pace",
    bestTime: "8:30 AM – 4:30 PM",
    priceNote: "100% tailored to your train/flight schedule",
    image: img("sandstone-cenotaph.webp"),
    imageAlt: "Intricately carved sandstone chhatri domes in Jodhpur's historic gardens",
    highlights: [
      "Seamless full-day route combining monuments & hidden alleys",
      "Includes Mandore's ancient royal cenotaphs & rock gardens",
      "Lunch break at an authentic local Marwari kitchen",
      "Flexible pacing for families, solo travelers & senior guests",
    ],
    includes: [
      "Dedicated local guide for the entire day",
      "Private AC vehicle option with airport/station drop-off",
      "Custom itinerary adjustments on the fly",
    ],
    itinerary: [
      {
        time: "08:30 AM",
        title: "Mehrangarh Fort & Jaswant Thada",
        detail:
          "Cover Jodhpur's crown jewels comfortably before afternoon warmth arrives.",
      },
      {
        time: "12:00 PM",
        title: "Blue City Walk, Stepwell & Marwari Lunch",
        detail:
          "Explore Toorji Ka Jhalra and enjoy a relaxed traditional thali lunch in the Old City.",
      },
      {
        time: "02:30 PM",
        title: "Mandore Gardens & Umaid Bhawan",
        detail:
          "Walk through ancient carved sandstone chhatris before closing at Umaid Bhawan Palace.",
      },
    ],
  },
];

export const HERO_MOMENTS: HeroMoment[] = [
  {
    id: "sunset",
    timeLabel: "05:30 PM",
    shortTitle: "Golden Hour",
    location: "Mehrangarh Ramparts",
    moodLine: "Volcanic sandstone ignites amber above a sea of blue rooftops.",
    image: img("mehrangarh-sunset.webp"),
    imageAlt: "Mehrangarh Fort glowing in golden sunset light above Jodhpur",
    recommendedTourId: "royal-fort-heritage",
    scrimClass: "from-indigo-deep/90 via-indigo-deep/70 to-amber-950/35",
  },
  {
    id: "dawn",
    timeLabel: "07:30 AM",
    shortTitle: "Blue Dawn",
    location: "Toorji Ka Jhalra",
    moodLine: "Cool emerald stepwell waters & hushed cobalt alleys before the crowds.",
    image: img("toorji-stepwell.webp"),
    imageAlt: "Golden morning light over Toorji Ka Jhalra stepwell surrounded by blue houses",
    recommendedTourId: "blue-city-stepwell-walk",
    scrimClass: "from-indigo-deep/90 via-indigo-deep/65 to-sky-950/35",
  },
  {
    id: "twilight",
    timeLabel: "07:15 PM",
    shortTitle: "Lantern Dusk",
    location: "Sardar Market · Ghanta Ghar",
    moodLine: "Warm brass lanterns, hand-pounded spices & freshly fried mirchi vada.",
    image: img("sardar-market.webp"),
    imageAlt: "Lantern-lit spice mounds and indigo textiles at Sardar Market near Ghanta Ghar",
    recommendedTourId: "sardar-market-twilight",
    scrimClass: "from-indigo-deep/95 via-indigo-deep/75 to-indigo-royal/40",
  },
];

export const LANDMARKS: LandmarkItem[] = [
  {
    id: "blue-city",
    name: "Brahmpuri & Navchokiya",
    era: "500+ Years of Living Heritage",
    area: "North-West Old City",
    summary:
      "A labyrinth of lime-washed indigo homes originally painted to stay cool under the Thar sun — home to hidden temples, doorway painters, and rooftop views.",
    insiderTip:
      "Morning light between 7:30 and 9:00 AM makes the cobalt walls glow without harsh midday shadows.",
    image: img("blue-city-aerial.webp"),
    imageAlt: "Dense cluster of vibrant blue-painted homes across Jodhpur's old quarter",
    mapX: 165,
    mapY: 228,
    bestHour: 7.5,
    timeLabel: "07:30 AM",
    durationHrs: 1.5,
  },
  {
    id: "stepwell",
    name: "Toorji Ka Jhalra",
    era: "1740s · Queen Toorji",
    area: "Gulab Sagar Quarter",
    summary:
      "A breathtaking red-sandstone stepwell rediscovered beneath decades of silt, showcasing symmetrical geometric staircases plunging deep into cool groundwater.",
    insiderTip:
      "Pair the stepwell with a quiet rooftop coffee overlooking the carved water tiers right after sunrise.",
    image: img("toorji-stepwell.webp"),
    imageAlt: "Carved red-sandstone steps of Toorji Ka Jhalra surrounded by blue Jodhpur houses",
    mapX: 305,
    mapY: 258,
    bestHour: 9,
    timeLabel: "09:00 AM",
    durationHrs: 1,
  },
  {
    id: "mehrangarh",
    name: "Mehrangarh Fort",
    era: "Founded 1459 · Rao Jodha",
    area: "400 ft Above Old City",
    summary:
      "One of India's most imposing hilltop citadels, carved seamlessly out of living volcanic rock with seven fortified gates, gilded palaces, and panoramic cannons.",
    insiderTip:
      "Arrive right after opening to hear folk musicians echo across the courtyard before tour buses arrive.",
    image: img("fort-cannons.webp"),
    imageAlt: "Historic bronze cannons along Mehrangarh Fort's sandstone ramparts overlooking Jodhpur",
    mapX: 430,
    mapY: 112,
    bestHour: 10.5,
    timeLabel: "10:30 AM",
    durationHrs: 2,
  },
  {
    id: "jaswant-thada",
    name: "Jaswant Thada",
    era: "Built 1899 · Makrana Marble",
    area: "Below Mehrangarh Ridge",
    summary:
      "Known as the Taj Mahal of Marwar, this luminous white marble cenotaph glows warmly whenever sunlight passes through its paper-thin carved lattice sheets.",
    insiderTip:
      "Stand by the lakeside terrace for the single cleanest unobstructed photograph of Mehrangarh Fort's skyline.",
    image: img("jaswant-thada.webp"),
    imageAlt: "Carved white marble arches and domes of Jaswant Thada",
    mapX: 575,
    mapY: 170,
    bestHour: 13.5,
    timeLabel: "01:30 PM",
    durationHrs: 1,
  },
  {
    id: "umaid-bhawan",
    name: "Umaid Bhawan Palace",
    era: "1928–1943 · Chittar Sandstone",
    area: "Chittar Hill",
    summary:
      "Built during a severe famine to employ thousands of Marwar artisans, this golden Art-Deco palace remains one of the world's largest private royal residences.",
    insiderTip:
      "Late afternoon sunlight turns the hand-fitted interlocking sandstone blocks warm honey-gold.",
    image: img("umaid-bhawan-lawns.webp"),
    imageAlt: "Umaid Bhawan Palace framed by wide sunlit green lawns and dramatic clouds",
    mapX: 735,
    mapY: 158,
    bestHour: 16,
    timeLabel: "04:00 PM",
    durationHrs: 1.5,
  },
  {
    id: "sardar-market",
    name: "Ghanta Ghar & Thar Dusk",
    era: "1912 · Clock Tower & Dunes",
    area: "Sardar Market / Osian Edge",
    summary:
      "As shadows lengthen, either plunge into lantern-lit spice & bandhani lanes around Ghanta Ghar or ride west onto quiet golden Thar dunes.",
    insiderTip:
      "Order freshly fried mirchi vada around 6 PM when the evening crowd gathers under the glowing Clock Tower.",
    image: img("sardar-market.webp"),
    imageAlt: "Lantern-lit spices and Clock Tower at Sardar Market during twilight",
    mapX: 875,
    mapY: 236,
    bestHour: 18.5,
    timeLabel: "06:30 PM",
    durationHrs: 1.5,
  },
];

export const DAY_PRESETS: DayPreset[] = [
  {
    id: "royal",
    label: "Royal Classic",
    tagline: "Fort, marble cenotaph & palace",
    stopIds: ["mehrangarh", "jaswant-thada", "umaid-bhawan"],
  },
  {
    id: "photo",
    label: "Photographer's Trail",
    tagline: "Blue alleys, stepwell & dusk bazaar",
    stopIds: ["blue-city", "stepwell", "mehrangarh", "sardar-market"],
  },
  {
    id: "complete",
    label: "Full Blue City Day",
    tagline: "Sunrise to lantern twilight",
    stopIds: ["blue-city", "stepwell", "mehrangarh", "jaswant-thada", "sardar-market"],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g1",
    src: img("mehrangarh-sunset.webp"),
    alt: "Mehrangarh Fort silhouetted under pastel sunset clouds",
    caption: "Golden Dusk Over Mehrangarh",
    location: "Mehrangarh Cliff",
    aspect: "landscape",
  },
  {
    id: "g2",
    src: img("blue-city-aerial.webp"),
    alt: "Aerial panorama of vibrant cobalt-blue rooftops in Jodhpur",
    caption: "Sea of Marwar Indigo",
    location: "Brahmpuri Quarter",
    aspect: "portrait",
  },
  {
    id: "g3",
    src: img("sardar-market.webp"),
    alt: "Spices and indigo bandhani fabrics glowing under market lanterns",
    caption: "Twilight Spice & Textile Lanes",
    location: "Sardar Market · Ghanta Ghar",
    aspect: "landscape",
  },
  {
    id: "g4",
    src: img("thar-desert-sunset.webp"),
    alt: "Camel caravan silhouetted on sunlit Thar Desert dunes",
    caption: "Silence of the Thar Dunes",
    location: "Osian · Marwar",
    aspect: "landscape",
  },
  {
    id: "g5",
    src: img("toorji-stepwell.webp"),
    alt: "Symmetrical carved staircases of Toorji Ka Jhalra stepwell",
    caption: "Royal Water Architecture",
    location: "Toorji Ka Jhalra",
    aspect: "landscape",
  },
  {
    id: "g6",
    src: img("umaid-bhawan-reflection.webp"),
    alt: "Umaid Bhawan Palace mirrored in calm water",
    caption: "Golden Sandstone Reflections",
    location: "Umaid Bhawan Palace",
    aspect: "landscape",
  },
  {
    id: "g7",
    src: img("sandstone-cenotaph.webp"),
    alt: "Carved sandstone domes and pillars of historic Marwar cenotaphs",
    caption: "Hand-Carved Marwar Domes",
    location: "Mandore Heritage Precinct",
    aspect: "portrait",
  },
  {
    id: "g8",
    src: img("fort-cannons.webp"),
    alt: "Historic cannons along the sunny parapet of Mehrangarh Fort",
    caption: "Guardians of the Citadel",
    location: "Chamunda Ramparts",
    aspect: "landscape",
  },
];

export const TRAVEL_STORIES: TravelStory[] = [
  {
    id: "story-mehrangarh",
    title: "How to Experience Mehrangarh Without the Midday Crowds",
    category: "Heritage Guide",
    readTime: "3 min read",
    excerpt:
      "The exact morning route through the seven gates, hidden cannon vantage points, and courtyard acoustics most visitors rush past.",
    image: img("mehrangarh-sunset.webp"),
    imageAlt: "Mehrangarh Fort in warm sunset light",
    paragraphs: [
      "Most visitors arrive at Mehrangarh Fort around 11 AM, just as tour buses peak and the sandstone courtyards heat up. Starting at 8:30 AM transforms the citadel into a quiet, cinematic walk where you can still hear folk musicians tuning their ravanhatha by the gates.",
      "Pause at Loha Pol (Iron Gate) to notice the historic palm imprints and cannonball scars along Dedh Kangra Pol — small details that bring five centuries of Marwar history to life far more vividly than any audio plaque.",
      "Finish on the southern ramparts beside the historic Kilkila cannon for an unobstructed panoramic view over the densest indigo cluster of Old Jodhpur below.",
    ],
    localTip:
      "Wear light breathable cotton and slip-on walking shoes — you'll save time at temple courtyards and stay cool on sandstone climbs.",
  },
  {
    id: "story-old-city-food",
    title: "Inside Sardar Market: Spices, Indigo & Jodhpur's Best Street Bites",
    category: "Culture & Food",
    readTime: "4 min read",
    excerpt:
      "From sizzling Mirchi Vada to century-old spice blenders and hand-dyed bandhani textiles — how to explore the Old City bazaar like a local.",
    image: img("sardar-market.webp"),
    imageAlt: "Lantern-lit Sardar Market spices and Clock Tower at dusk",
    paragraphs: [
      "Built around the iconic Ghanta Ghar clock tower, Sardar Market is the living heartbeat of Jodhpur. By late afternoon, lantern light spills across baskets of Mathania red chilies, saffron, hand-pounded garam masala, and folded stacks of indigo bandhani fabrics.",
      "For food lovers, Jodhpur is Rajasthan's undisputed snack capital: crisp pyaaz kachori, spiced green chili mirchi vada, and thick chilled makhaniya lassi served in earthen clay cups.",
      "Going with a local guide keeps the walk relaxed and honest — you visit generational artisans directly rather than tourist commission showrooms.",
    ],
    localTip:
      "Ask for freshly fried mirchi vada around 9 AM or 5 PM when batches come straight out of the kadhai.",
  },
  {
    id: "story-thar-sunset",
    title: "Beyond the City Walls: Bishnoi Villages & Sunset on the Thar Dunes",
    category: "Desert & Nature",
    readTime: "3 min read",
    excerpt:
      "Just an hour outside Jodhpur lies a quiet world of desert wildlife sanctuaries, handloom weavers, and uncrowded golden dunes.",
    image: img("thar-desert-sunset.webp"),
    imageAlt: "Golden sunset over Thar Desert dunes with camels",
    paragraphs: [
      "You don't need a 6-hour highway journey to feel the stillness of the Thar Desert. Within an hour of Jodhpur, the Bishnoi hamlets and Osian dunes open into wide golden horizons dotted with khejri trees and wild blackbuck.",
      "The Bishnoi community has practiced strict wildlife and tree conservation for over 500 years. Visiting local potters and handloom dhurrie weavers offers a genuine glimpse into rural Marwar craftsmanship.",
      "Stay until the sun dips below the dunes — within ten minutes the desert sky shifts from deep saffron to cool twilight indigo while stars begin to appear overhead.",
    ],
    localTip:
      "Bring a light scarf or windbreaker between November and February — desert temperatures drop quickly right after sunset.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Emily Johnson",
    origin: "New York, USA",
    tourTaken: "Royal Forts & Blue City Walk",
    rating: 5,
    quote:
      "Walking through the Blue City alleys at sunrise felt like stepping into a private film set. Zero pushy shops, unforgettable stories at Mehrangarh, and the best chai of our entire India trip.",
    avatar: img("person-1.webp"),
  },
  {
    id: "t2",
    name: "Mark Smith",
    origin: "London, UK",
    tourTaken: "Sardar Market & Cultural Immersion",
    rating: 5,
    quote:
      "Knowing the hidden corners around Ghanta Ghar and Toorji stepwell made all the difference. Warm, patient, deeply knowledgeable — easily the highlight of our two weeks in Rajasthan.",
    avatar: img("person-2.webp"),
  },
  {
    id: "t3",
    name: "Sophia Lee",
    origin: "Sydney, Australia",
    tourTaken: "Thar Desert & Bishnoi Safari",
    rating: 5,
    quote:
      "Watching sunset over quiet dunes after visiting local Bishnoi weavers was magical. Everything ran smoothly from hotel pickup to drop-off, with genuine family-like hospitality.",
    avatar: img("person-3.webp"),
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "Are all tours private, or will I be placed in a big group?",
    answer:
      "Every tour is 100% private for you, your family, or your friends. We move at your pace — whether you love stopping for photography, want deep historical context, or prefer a relaxed morning walk.",
  },
  {
    question: "Do you take guests to commission-based tourist shops?",
    answer:
      "Never. Our promise is honest, pressure-free local guiding. If you want to buy spices, textiles, or handicrafts, we introduce you to trusted neighborhood shops and tell you fair local prices.",
  },
  {
    question: "When is the best season and time of day to visit Jodhpur?",
    answer:
      "October through March offers crisp, sunny desert weather (15°C–28°C). Even in warmer months, our 7:30 AM Blue City walks and late-afternoon twilight tours keep you comfortable and in the best light.",
  },
  {
    question: "Can you customize a tour around my train or flight timing?",
    answer:
      "Yes! Share your arrival and departure times in the booking form below (or on WhatsApp), and we'll build a smooth route including optional AC car transfers from Jodhpur Airport or Railway Station.",
  },
  {
    question: "Are monument entry tickets included, and how do payments work?",
    answer:
      "Monument entry tickets (like Mehrangarh Fort and Umaid Bhawan) are paid directly at official counters so everything stays transparent. Guiding and vehicle fees are confirmed clearly on WhatsApp before your tour.",
  },
];
