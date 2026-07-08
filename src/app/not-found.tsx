import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { getWhatsAppLink, getTelLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

/** Branded 404 — a lost visitor should still see the Call/WhatsApp CTAs, not a dead end. */
export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <h1 className="mb-3 font-display text-4xl font-semibold text-pineDark">Page not found</h1>
      <p className="mb-7 max-w-md text-inkSoft">
        The page you&rsquo;re looking for doesn&rsquo;t exist. But we&rsquo;re still one message
        away — reach {siteConfig.business.shortName} directly.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href={getWhatsAppLink("default")} variant="whatsapp" icon={MessageCircle} external>
          WhatsApp Us
        </Button>
        <Button href={getTelLink()} variant="call" icon={Phone}>
          Call Store
        </Button>
      </div>
      <Link href="/" className="mt-6 text-sm font-semibold text-pine underline">
        Back to homepage
      </Link>
    </div>
  );
}
