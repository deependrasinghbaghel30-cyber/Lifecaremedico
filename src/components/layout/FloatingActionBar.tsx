import { Phone, MessageCircle, MapPin, Truck } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { getWhatsAppLink, getTelLink } from "@/lib/whatsapp";

/**
 * Sticky mobile bottom bar — the highest-intent actions (Call, WhatsApp,
 * Directions, Home Delivery) are always one thumb-tap away, on every
 * section of the page. Hidden on large screens where the header CTAs
 * and floating circles already cover this need.
 */
export function FloatingActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-mintLine bg-white shadow-[0_-6px_18px_rgba(0,0,0,0.08)] lg:hidden">
      <a href={getTelLink()} className="flex flex-col items-center gap-0.5 py-2 text-[10.5px] font-bold text-pineDark">
        <Phone className="h-[19px] w-[19px]" aria-hidden />
        Call
      </a>
      <a
        href={getWhatsAppLink("default")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-0.5 bg-[#075E54] py-2 text-[10.5px] font-bold text-white"
      >
        <MessageCircle className="h-[19px] w-[19px]" aria-hidden />
        WhatsApp
      </a>
      <a
        href={siteConfig.contact.googleMapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-0.5 py-2 text-[10.5px] font-bold text-pine"
      >
        <MapPin className="h-[19px] w-[19px]" aria-hidden />
        Directions
      </a>
      <a
        href={getWhatsAppLink("delivery")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-0.5 py-2 text-[10.5px] font-bold text-pine"
      >
        <Truck className="h-[19px] w-[19px]" aria-hidden />
        Delivery
      </a>
    </div>
  );
}
