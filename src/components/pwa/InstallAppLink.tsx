"use client";

import { useState } from "react";
import { useInstallPrompt } from "@/lib/pwa/useInstallPrompt";
import { InstallGuideModal } from "./InstallGuideModal";

/**
 * Small permanent "Install App" link (used in the footer) so visitors who
 * dismissed the top banner — or arrived after the app became installable —
 * can still find the install flow.
 */
export function InstallAppLink() {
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
      <button onClick={handleClick} className="hover:text-white">
        Install App
      </button>
      {showGuide && <InstallGuideModal platform={platform} onClose={() => setShowGuide(false)} />}
    </>
  );
}
