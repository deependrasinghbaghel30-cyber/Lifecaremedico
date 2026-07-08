"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { getWhatsAppLink, getTelLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#why-us", label: "Why Us" },
  { href: "#categories", label: "Products" },
  { href: "#delivery", label: "Delivery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { business } = siteConfig;

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-mintLine bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-bold text-pineDark">
          <Image
            src={business.logo}
            alt={`${business.name} logo`}
            width={38}
            height={38}
            className="rounded-lg object-cover"
          />
          <span>{business.shortName}</span>
        </a>

        <nav className="hidden gap-6 text-sm font-semibold lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-pine">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden gap-2.5 lg:flex">
          <Button href={getTelLink()} variant="outline" icon={Phone}>
            Call Now
          </Button>
          <Button href={getWhatsAppLink("default")} variant="whatsapp" icon={MessageCircle} external>
            WhatsApp
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="p-1.5 text-pineDark lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col border-t border-mintLine bg-paper px-5 pb-4 pt-2 lg:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-mintLine py-2.5 text-sm font-semibold"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
