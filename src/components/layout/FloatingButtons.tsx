import { Phone, MessageCircle } from "lucide-react";
import { getWhatsAppLink, getTelLink } from "@/lib/whatsapp";
import { FloatingInstallButton } from "@/components/pwa/FloatingInstallButton";

/**
 * Floating circular Call + WhatsApp buttons, bottom-right of the viewport,
 * plus the Install App pill above them (auto-hides once installed). Sits
 * above the mobile action bar on small screens, and stands alone on
 * desktop where the mobile bar is hidden. `items-end` keeps every button —
 * pill or circle — flush against the right edge regardless of its width.
 */
export function FloatingButtons() {
  return (
    <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-3 lg:bottom-6 lg:right-6">
      <FloatingInstallButton />

      <a
        href={getTelLink()}
        aria-label="Call now"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-pine text-white shadow-xl transition-transform hover:scale-105"
      >
        <Phone className="h-6 w-6" aria-hidden />
      </a>
      <a
        href={getWhatsAppLink("default")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#075E54] text-white shadow-xl transition-transform hover:scale-105"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#075E54] opacity-50" aria-hidden />
        <MessageCircle className="relative h-6 w-6" aria-hidden />
      </a>
    </div>
  );
}
