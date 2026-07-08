import { siteConfig } from "@/config/site.config";
import type { WhatsAppMessages } from "@/types/config";

export function getWhatsAppLink(messageKey: keyof WhatsAppMessages = "default"): string {
  const message = siteConfig.whatsappMessages[messageKey] ?? siteConfig.whatsappMessages.default;
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function getTelLink(): string {
  return `tel:${siteConfig.contact.phone}`;
}
