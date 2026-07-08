import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";

export function buildMetadata(): Metadata {
  const { business } = siteConfig;
  return {
    metadataBase: new URL(business.siteUrl),
    title: business.seo.title,
    description: business.seo.description,
    keywords: business.seo.keywords,
    applicationName: business.shortName,
    manifest: "/manifest.json",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: business.shortName,
    },
    other: {
      "mobile-web-app-capable": "yes",
    },
    openGraph: {
      title: business.seo.title,
      description: business.seo.description,
      images: [business.heroImage],
      type: "website",
      url: business.siteUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: business.seo.title,
      description: business.seo.description,
      images: [business.heroImage],
    },
  };
}

export function buildStructuredData() {
  const { business, contact, googleRating, hours } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "Pharmacy",
    name: business.name,
    image: `${business.siteUrl}${business.heroImage}`,
    telephone: contact.phone,
    url: business.siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address,
    },
    areaServed: business.areaServed,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: googleRating.score,
      reviewCount: googleRating.count,
    },
    openingHoursSpecification: hours.schedule
      .filter((d) => d.open)
      .map((d) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: d.day,
        opens: d.from,
        closes: d.to,
      })),
    description: business.seo.description,
  };
}
