import Image from "next/image";
import { MessageCircle, Phone, ShieldCheck, Truck, BadgeCheck } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { getWhatsAppLink, getTelLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { StatusBadge } from "./StatusBadge";

export function Hero() {
  const { business } = siteConfig;

  return (
    <section className="overflow-hidden bg-gradient-to-b from-mint to-paper pb-14 pt-10 md:pb-16 md:pt-14">
      <Container className="grid items-center gap-9 md:grid-cols-[1.05fr_0.95fr] md:gap-12">
        <div className="animate-fade-up">
          <span className="mb-3.5 inline-flex items-center rounded-full border border-mintLine bg-mint px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-pine">
            {business.yearsExperience}+ Years Serving The Neighbourhood
          </span>

          <h1 className="mb-4 font-display text-4xl font-semibold leading-tight text-pineDark md:text-5xl">
            {business.tagline}
          </h1>

          <p className="mb-5 max-w-lg text-[17px] leading-relaxed text-inkSoft">
            {business.about.split(".")[0]}.
          </p>

          <div className="mb-6">
            <StatusBadge />
          </div>

          <div className="mb-6 flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-mintLine bg-white px-3 py-2 text-xs font-semibold text-pineDark">
              <ShieldCheck className="h-3.5 w-3.5 text-amberDark" aria-hidden /> 100% Genuine Medicines
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-mintLine bg-white px-3 py-2 text-xs font-semibold text-pineDark">
              <Truck className="h-3.5 w-3.5 text-amberDark" aria-hidden /> Free Home Delivery
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-mintLine bg-white px-3 py-2 text-xs font-semibold text-pineDark">
              <BadgeCheck className="h-3.5 w-3.5 text-amberDark" aria-hidden /> Licensed Pharmacist
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button href={getWhatsAppLink("hero")} variant="whatsapp" icon={MessageCircle} external>
              Order on WhatsApp
            </Button>
            <Button href={getTelLink()} variant="call" icon={Phone}>
              Call Store
            </Button>
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:150ms]">
          <div className="relative aspect-[4/3.1] w-full overflow-hidden rounded-[20px] shadow-2xl shadow-pine/15">
            <Image
              src={business.heroImage}
              alt={`${business.name} store front`}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl bg-pineDark/85 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur">
            <Truck className="h-[18px] w-[18px]" aria-hidden />
            Delivery within {business.avgDeliveryTime}
          </div>
        </div>
      </Container>
    </section>
  );
}
