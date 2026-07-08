import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { getWhatsAppLink, getTelLink } from "@/lib/whatsapp";
import { InstallAppLink } from "@/components/pwa/InstallAppLink";

export function Footer() {
  const { business, contact } = siteConfig;

  return (
    <footer className="bg-pineDark py-11 text-[13.5px] text-white/80">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-8 grid gap-7 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <div className="mb-3 flex items-center gap-2.5 font-display text-lg font-bold text-white">
              <Image src={business.logo} alt={`${business.name} logo`} width={34} height={34} className="rounded-lg" />
              {business.name}
            </div>
            <p className="max-w-sm text-white/65">{business.about}</p>
            <p className="mt-3 text-xs text-white/45">Drug License No: {business.licenseNumber}</p>
          </div>

          <div>
            <h4 className="mb-3.5 text-sm font-bold text-white">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <a href="#about" className="hover:text-white">About</a>
              <a href="#categories" className="hover:text-white">Products</a>
              <a href="#delivery" className="hover:text-white">Delivery</a>
              <a href="#contact" className="hover:text-white">Contact</a>
              <InstallAppLink />
            </div>
          </div>

          <div>
            <h4 className="mb-3.5 text-sm font-bold text-white">Contact</h4>
            <p className="mb-2 text-white/65">{contact.address}</p>
            <p className="mb-1">
              <a href={getTelLink()} className="hover:text-white">{contact.phoneDisplay}</a>
            </p>
            <p>
              <a href={getWhatsAppLink("default")} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Chat on WhatsApp
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 border-t border-white/10 pt-5 text-center text-xs text-white/55">
          <div className="flex gap-4">
            <a href="/privacy" className="hover:text-white">Privacy Policy</a>
            <a href="/terms" className="hover:text-white">Terms of Service</a>
          </div>
          <div>
            © {new Date().getFullYear()} {business.name}. {siteConfig.footerNote}
          </div>
        </div>
      </div>
    </footer>
  );
}
