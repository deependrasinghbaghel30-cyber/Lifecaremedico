import type { IconName } from "@/lib/icons";

export interface DaySchedule {
  day: string;
  open: boolean;
  from?: string; // 24hr "HH:MM"
  to?: string; // 24hr "HH:MM"
}

export interface WhatsAppMessages {
  default: string;
  hero: string;
  delivery: string;
  contact: string;
  reviews: string;
}

export interface FeatureItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface Review {
  name: string;
  location: string;
  rating: number; // 1-5
  text: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface SiteTheme {
  pine: string;
  pineDark: string;
  mint: string;
  mintLine: string;
  amber: string;
  amberDark: string;
}

export interface SiteConfig {
  business: {
    name: string;
    shortName: string;
    tagline: string;
    about: string;
    yearsExperience: number;
    happyCustomers: string;
    avgDeliveryTime: string;
    licenseNumber: string;
    areaServed: string[];
    logo: string;
    heroImage: string;
    aboutImage: string;
    siteUrl: string;
    seo: {
      title: string;
      description: string;
      keywords: string[];
    };
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    address: string;
    googleMapsEmbedSrc: string;
    googleMapsDirectionsUrl: string;
    googleReviewsUrl: string;
  };
  whatsappMessages: WhatsAppMessages;
  hours: {
    schedule: DaySchedule[];
  };
  theme: SiteTheme;
  categories: FeatureItem[];
  whyUs: FeatureItem[];
  googleRating: { score: number; count: number };
  googleReviews: Review[];
  testimonials: Review[];
  gallery: GalleryImage[];
  faqs: Faq[];
  analytics: {
    googleAnalyticsId: string;
    metaPixelId: string;
  };
  footerNote: string;
}
