"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { useInstallPrompt } from "@/lib/pwa/useInstallPrompt";
import { InstallGuideModal } from "./InstallGuideModal";

/**
 * Persistent floating "Install App" pill, shown alongside the Call/WhatsApp
 * circles. Unlike InstallBanner (which is dismissible and nags only once),
 * this stays quietly available the whole time the app isn't installed, and
 * disappears the moment `isStandalone` flips true — either because the
 * visitor just installed it, or because they're already using the
 * installed app.
 */
export function FloatingInstallButton() {
  const { canPromptNatively, promptInstall, isStandalone, platform } = useInstallPrompt();
  const [showGuide, setShowGuide] = useState(false);

  if (isStandalone) return null;

  async function handleClick() {
    if (canPromptNatively) {
      await promptInstall();
      return;
    }
    setShowGuide(true);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label="Install app"
        className="animate-fade-up flex h-14 items-center gap-2 rounded-full border-2 border-pine bg-white pl-4 pr-5 text-sm font-bold text-pine shadow-xl transition-all hover:-translate-y-0.5 hover:bg-pine hover:text-white"
      >
        <span className="relative flex h-2.5 w-2.5 flex-none">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" aria-hidden />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber" aria-hidden />
        </span>
        <Download className="h-[18px] w-[18px] flex-none" aria-hidden />
        Install App
      </button>

      {showGuide && <InstallGuideModal platform={platform} onClose={() => setShowGuide(false)} />}
    </>
  );
}
