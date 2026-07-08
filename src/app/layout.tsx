import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Fraunces, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { siteConfig } from "@/config/site.config";
import { buildMetadata } from "@/lib/seo";
import { buildThemeStyle } from "@/lib/theme";
import { StructuredData } from "@/components/StructuredData";
import { FloatingActionBar } from "@/components/layout/FloatingActionBar";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { InstallBanner } from "@/components/pwa/InstallBanner";
import { ServiceWorkerRegister } from "@/components/pwa/ServiceWorkerRegister";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = buildMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: siteConfig.theme.pine,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const themeStyle = buildThemeStyle(siteConfig.theme);
  const { googleAnalyticsId, metaPixelId } = siteConfig.analytics;

  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        {/* Per-store theme colors from site.config.ts, applied as CSS vars
            so every Tailwind color utility (bg-pine, text-amberDark, etc.)
            picks up the new palette with zero Tailwind-config edits. */}
        {/* eslint-disable-next-line react/no-danger */}
        <style dangerouslySetInnerHTML={{ __html: themeStyle }} />
        <StructuredData />
      </head>
      <body className="bg-paper font-body text-ink antialiased pb-16 lg:pb-0">
        <InstallBanner />
        {children}
        <FloatingActionBar />
        <FloatingButtons />
        <ServiceWorkerRegister />

        {/* Analytics only load if the client has provided real IDs in
            site.config.ts — zero third-party scripts by default. */}
        {googleAnalyticsId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${googleAnalyticsId}');`}
            </Script>
          </>
        )}
        {metaPixelId && (
          <Script id="meta-pixel-init" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${metaPixelId}');
              fbq('track', 'PageView');`}
          </Script>
        )}
      </body>
    </html>
  );
}
