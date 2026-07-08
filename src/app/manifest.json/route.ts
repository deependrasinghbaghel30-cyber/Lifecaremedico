import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site.config";

// Serving this from a route handler (rather than the static public/ file)
// keeps the manifest driven by site.config.ts — edit the config once and
// name, colors and icons all stay in sync automatically.
export const dynamic = "force-static";

export async function GET() {
  const { business, theme } = siteConfig;

  const manifest = {
    name: business.name,
    short_name: business.shortName,
    description: business.seo.description,
    start_url: "/",
    scope: "/",
    id: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#FBFAF7",
    theme_color: theme.pine,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };

  return NextResponse.json(manifest, {
    headers: { "Content-Type": "application/manifest+json" },
  });
}
