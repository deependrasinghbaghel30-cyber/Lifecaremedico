"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { Share, PlusSquare, MoreVertical } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import type { InstallPlatform } from "@/lib/pwa/useInstallPrompt";

interface InstallGuideModalProps {
  platform: InstallPlatform;
  onClose: () => void;
}

/** Manual "how to install" steps for browsers without a native install prompt. */
export function InstallGuideModal({ platform, onClose }: InstallGuideModalProps) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Install app instructions"
      >
        <div className="mb-4 flex items-center gap-3">
          <Image src={siteConfig.business.logo} alt="" width={40} height={40} className="rounded-xl" />
          <h3 className="font-display text-lg font-semibold text-pineDark">Install this app</h3>
        </div>

        {platform === "ios" ? (
          <ol className="space-y-3.5 text-sm text-inkSoft">
            <Step n={1}>
              Tap the <Share className="mx-1 inline h-4 w-4 text-pine" aria-hidden /> Share icon in
              Safari&rsquo;s toolbar.
            </Step>
            <Step n={2}>
              Scroll down and tap{" "}
              <PlusSquare className="mx-1 inline h-4 w-4 text-pine" aria-hidden /> &ldquo;Add to Home
              Screen&rdquo;.
            </Step>
            <Step n={3}>Tap &ldquo;Add&rdquo; — the app icon appears on your home screen.</Step>
          </ol>
        ) : (
          <ol className="space-y-3.5 text-sm text-inkSoft">
            <Step n={1}>
              Tap the <MoreVertical className="mx-1 inline h-4 w-4 text-pine" aria-hidden /> menu in your
              browser.
            </Step>
            <Step n={2}>Tap &ldquo;Install app&rdquo; or &ldquo;Add to Home screen&rdquo;.</Step>
            <Step n={3}>Confirm — the app icon appears on your home screen.</Step>
          </ol>
        )}

        <button
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-pine py-2.5 text-sm font-bold text-white hover:bg-pineDark"
        >
          Got it
        </button>
      </div>
    </div>
  );
}

function Step({ n, children }: { n: number; children: ReactNode }) {
  return (
    <li className="flex items-center gap-3">
      <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-mint text-xs font-bold text-pine">
        {n}
      </span>
      <span>{children}</span>
    </li>
  );
}
