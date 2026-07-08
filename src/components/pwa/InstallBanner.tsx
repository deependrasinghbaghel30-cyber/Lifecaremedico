"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, Download } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { useInstallPrompt } from "@/lib/pwa/useInstallPrompt";
import { InstallGuideModal } from "./InstallGuideModal";

const DISMISS_KEY = "pwa-install-dismissed-at";
const DISMISS_DAYS = 7;

/**
 * Slim top banner shown to eligible, not-yet-installed visitors:
 * - Chrome/Edge/Android → native install prompt.
 * - iOS Safari / other browsers → the manual InstallGuideModal.
 * Dismissible, and stays dismissed for a week (checked via localStorage)
 * so it never feels naggy. Renders nothing once the app is installed.
 */
export function InstallBanner() {
  const { canPromptNatively, promptInstall, isStandalone, platform } = useInstallPrompt();
  const [visible, setVisible] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (isStandalone) return;
    const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || 0);
    const daysSince = (Date.now() - dismissedAt) / (1000 * 60 * 60 * 24);
    if (dismissedAt && daysSince < DISMISS_DAYS) return;

    const timer = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(timer);
  }, [isStandalone]);

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setVisible(false);
    setShowGuide(false);
  }

  async function handleInstallClick() {
    if (canPromptNatively) {
      const outcome = await promptInstall();
      if (outcome !== "unavailable") setVisible(false);
      return;
    }
    setShowGuide(true);
  }

  if (isStandalone || !visible) return null;

  return (
    <>
      <div className="relative z-40 flex items-center gap-3 bg-pine px-4 py-2.5 text-white">
        <Image
          src={siteConfig.business.logo}
          alt=""
          width={32}
          height={32}
          className="hidden rounded-lg sm:block"
        />
        <p className="flex-1 text-[13px] font-medium leading-tight">
          Install the {siteConfig.business.shortName} app for faster ordering &amp; offline access.
        </p>
        <button
          onClick={handleInstallClick}
          className="flex flex-none items-center gap-1.5 rounded-lg bg-amber px-3 py-1.5 text-xs font-bold text-pineDark transition-colors hover:bg-amberDark hover:text-white"
        >
          <Download className="h-3.5 w-3.5" aria-hidden /> Install
        </button>
        <button onClick={dismiss} aria-label="Dismiss install banner" className="flex-none p-1 text-white/70 hover:text-white">
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>

      {showGuide && <InstallGuideModal platform={platform} onClose={dismiss} />}
    </>
  );
}
