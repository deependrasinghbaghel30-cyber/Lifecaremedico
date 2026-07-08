import type { SiteConfig } from "@/types/config";

/**
 * ============================================================
 *  SITE CONFIG — THE ONLY FILE YOU EDIT TO REBRAND THIS SITE
 * ============================================================
 *  Change business name, images, colors, phone, WhatsApp,
 *  address, hours, categories, reviews and gallery here.
 *  Every component in /src/components reads from this object —
 *  nothing else in the codebase needs to change for a new store.
 * ============================================================
 */
export const siteConfig: SiteConfig = {
  business: {
    name: "Life Care Medico",
    shortName: "Life Care",
    tagline: "Genuine medicines, delivered to your door — today.",
    about:
      "A trusted neighbourhood pharmacy serving families with genuine medicines, expert advice and fast home delivery. Our licensed pharmacist personally checks every order before it leaves the counter.",
    yearsExperience: 8,
    happyCustomers: "12,000+",
    avgDeliveryTime: "35 min",
    licenseNumber: "MH-PUN-2016-04821",
    areaServed: ["Baner", "Balewadi", "Baner-Balewadi", "Pune"],
    logo: "/images/logo.png",
    heroImage: "/images/hero.jpg",
    aboutImage: "/images/about.jpg",
    // Set this to the real production domain before deploying —
    // used for SEO metadata, sitemap.xml and structured data.
    siteUrl: "https://www.lifecaremedico.example.com", // TODO: replace with the real domain once purchased
    seo: {
      title: "Life Care Medico — Genuine Medicines & Fast Home Delivery",
      description:
        "Life Care Medico offers 100% genuine medicines, licensed pharmacist advice and fast home delivery. Order now on WhatsApp or call directly.",
      keywords: [
        "medical store near me",
        "pharmacy home delivery",
        "genuine medicines",
        "chemist shop near me",
        "online medicine order",
      ],
    },
  },

  contact: {
    phone: "+919876543210",
    phoneDisplay: "+91 98765 43210",
    whatsapp: "919876543210", // digits only, with country code, no plus sign
    address: "Shop No. 4, Sunrise Complex, Baner Road, Baner, Pune, Maharashtra 411045",
    googleMapsEmbedSrc: "https://www.google.com/maps?q=Baner,Pune&output=embed",
    googleMapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Baner,Pune",
    googleReviewsUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",
  },

  // Every WhatsApp button on the site can carry its own pre-filled message.
  whatsappMessages: {
    default: "Hi! I would like to order medicines / ask about availability.",
    hero: "Hi! I'd like to order medicines. Here is my list:",
    delivery: "Hi! I need home delivery of medicines. My address is:",
    contact: "Hi! I have a query about medicines / an order.",
    reviews: "Hi! I wanted to ask something before ordering.",
  },

  hours: {
    // dayIndex 0=Sun...6=Sat (matches JS Date.getDay()). Set open:false to close.
    schedule: [
      { day: "Sunday", open: true, from: "09:00", to: "22:00" },
      { day: "Monday", open: true, from: "08:00", to: "22:30" },
      { day: "Tuesday", open: true, from: "08:00", to: "22:30" },
      { day: "Wednesday", open: true, from: "08:00", to: "22:30" },
      { day: "Thursday", open: true, from: "08:00", to: "22:30" },
      { day: "Friday", open: true, from: "08:00", to: "22:30" },
      { day: "Saturday", open: true, from: "08:00", to: "22:30" },
    ],
  },

  theme: {
    pine: "#0F3D3E",
    pineDark: "#0A2B2C",
    mint: "#E9F3EF",
    mintLine: "#D3E6DE",
    amber: "#E8A33D",
    amberDark: "#C9822A",
  },

  categories: [
    { icon: "pill", title: "Prescription Medicines", description: "All major brands & generics" },
    { icon: "baby", title: "Baby & Mother Care", description: "Feeding, diapers, wellness" },
    { icon: "device", title: "Health Devices", description: "BP monitors, glucometers" },
    { icon: "leaf", title: "Wellness & Personal Care", description: "Skincare, supplements" },
  ],

  whyUs: [
    { icon: "shield", title: "100% Genuine Stock", description: "Every medicine is sourced directly from authorised distributors — no compromises, no unapproved substitutes." },
    { icon: "stethoscope", title: "Qualified Pharmacist On-Site", description: "Every order is checked by a licensed pharmacist before it leaves the store." },
    { icon: "truck", title: "Fast Home Delivery", description: "Order on WhatsApp or by phone and get medicines delivered to your doorstep." },
    { icon: "clock", title: "Long Operating Hours", description: "Open early and open late, including weekends." },
    { icon: "bell", title: "Prescription Reminders", description: "Send your prescription on WhatsApp and we'll remind you when it's time to refill." },
    { icon: "care", title: "Care Beyond the Counter", description: "Honest advice on generics, dosage and wellness — every visit." },
  ],

  googleRating: { score: 4.8, count: 214 },

  googleReviews: [
    { name: "Sunita R.", location: "Google review", rating: 5, text: "Very quick delivery, genuine medicines and the pharmacist explained the dosage clearly. Highly recommend." },
    { name: "Prakash M.", location: "Google review", rating: 5, text: "Best medical store in the area. Always stocked, never overcharge." },
    { name: "Farah S.", location: "Google review", rating: 4, text: "Good service, WhatsApp ordering is very convenient for elderly parents at home." },
  ],

  testimonials: [
    { name: "Meera Joshi", location: "Baner", rating: 5, text: "Ordered on WhatsApp at 10pm for my father's medicines — delivered within 40 minutes. Genuinely reliable." },
    { name: "Rahul Deshmukh", location: "Balewadi", rating: 5, text: "Been buying here for 3 years. Always genuine stock and the pharmacist explains dosages properly." },
    { name: "Anita Kulkarni", location: "Baner", rating: 5, text: "Home delivery is a lifesaver for my elderly parents. Polite staff and fair pricing every time." },
  ],

  gallery: [
    { src: "/images/gallery-1.jpg", alt: "Store exterior" },
    { src: "/images/gallery-2.jpg", alt: "Medicine shelves and counter" },
    { src: "/images/gallery-3.jpg", alt: "Pharmacist at work" },
    { src: "/images/gallery-4.jpg", alt: "Order packed for delivery" },
  ],

  faqs: [
    { question: "Do I need a prescription to order medicines?", answer: "Prescription medicines require a valid prescription — you can send a photo on WhatsApp. Over-the-counter items like wellness and baby care products don't need one." },
    { question: "Is there a minimum order for home delivery?", answer: "No minimum order. Even a single strip of medicine qualifies for free home delivery within our service area." },
    { question: "What are your delivery charges?", answer: "Home delivery is free within the Baner-Balewadi area. Orders outside this area may have a small delivery charge, confirmed before dispatch." },
    { question: "What payment methods do you accept?", answer: "Cash on delivery, UPI, and all major cards are accepted both in-store and on delivery." },
    { question: "How do I know the medicines are genuine?", answer: "All medicines are sourced directly from authorised distributors and checked by our licensed pharmacist before dispatch. Our drug license number is listed in the footer." },
    { question: "Can I get a refill reminder for regular medicines?", answer: "Yes — send us your prescription once on WhatsApp and we'll message you a reminder when it's time to refill." },
  ],

  analytics: {
    // Leave blank until the client has real accounts — no analytics script
    // loads at all if these are empty, so there's no performance or privacy
    // cost by default.
    googleAnalyticsId: "", // e.g. "G-XXXXXXXXXX"
    metaPixelId: "", // e.g. "1234567890123456"
  },

  footerNote: "All rights reserved.",
};
