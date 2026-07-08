"use client";

import { useEffect } from "react";

/**
 * Registers the service worker in production only. Skipping this in dev
 * avoids the classic Next.js gotcha where a cached SW serves stale
 * hot-reloaded assets. To test PWA/offline behaviour, use:
 *   npm run build && npm run start
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Fail silently — the site still works fully without offline support.
      });
    }
  }, []);

  return null;
}
