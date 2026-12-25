export type TourCategory = "all" | "heritage" | "culture" | "desert" | "custom";

export interface ItineraryStop {
  time: string;
  title: string;
  detail: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<TourCategory, "all">;
  duration: string;
  groupType: string;
  bestTime: string;
  priceNote: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  includes: string[];
  itinerary: ItineraryStop[];
}

export interface HeroMoment {
  id: string;
  timeLabel: string;
  shortTitle: string;
  location: string;
  moodLine: string;
  image: string;
  imageAlt: string;
  recommendedTourId: string;
  scrimClass: string;
}

export interface LandmarkItem {
  id: string;
  name: string;
  era: string;
  area: string;
  summary: string;
  insiderTip: string;
  image: string;
  imageAlt: string;
  /** Position on the 1000x360 illustrated Jodhpur skyline canvas */
  mapX: number;
  mapY: number;
  /** Ideal hour of day (24h decimal, e.g., 7.5 = 7:30 AM) */
  bestHour: number;
  timeLabel: string;
  durationHrs: number;
}

export interface DayPreset {
  id: string;
  label: string;
  tagline: string;
  stopIds: string[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  location: string;
  aspect: "landscape" | "portrait";
}

export interface TravelStory {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  localTip: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  origin: string;
  tourTaken: string;
  rating: number;
  quote: string;
  avatar: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BookingInquiry {
  name: string;
  email: string;
  phone: string;
  tourId: string;
  tourTitle: string;
  date: string;
  travelers: string;
  notes: string;
}
