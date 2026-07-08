"use client";

import { useEffect, useState } from "react";
import { getStoreStatus, type StoreStatus } from "@/lib/hours";

/**
 * Live "Open Now / Closed" badge. Computed client-side (not on the server)
 * so it always reflects the visitor's own clock, and refreshes every
 * minute so it never goes stale on a long-open tab.
 */
export function StatusBadge() {
  const [status, setStatus] = useState<StoreStatus | null>(null);

  useEffect(() => {
    setStatus(getStoreStatus());
    const interval = setInterval(() => setStatus(getStoreStatus()), 60_000);
    return () => clearInterval(interval);
  }, []);

  if (!status) {
    // Reserve the space so nothing shifts once the real status mounts.
    return <div className="h-[34px]" aria-hidden />;
  }

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border bg-white px-3.5 py-2 text-sm font-bold shadow-sm ${
        status.isOpen ? "border-emerald-200 text-emerald-700" : "border-red-200 text-red-600"
      }`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${status.isOpen ? "animate-pulse bg-emerald-500" : "bg-red-500"}`}
        aria-hidden
      />
      {status.label}
      <span className="font-medium text-inkSoft">· {status.hint}</span>
    </div>
  );
}
