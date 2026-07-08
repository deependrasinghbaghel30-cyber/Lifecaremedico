import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/ui/Container";

export function About() {
  const { business } = siteConfig;

  return (
    <section id="about" className="bg-white py-16">
      <Container className="grid items-center gap-9 md:grid-cols-[0.95fr_1.05fr]">
        <div className="relative aspect-[4/3] w-full animate-fade-up overflow-hidden rounded-[20px] shadow-lg">
          <Image
            src={business.aboutImage}
            alt={`Inside ${business.name}`}
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="animate-fade-up [animation-delay:120ms]">
          <span className="mb-3 inline-block rounded-full border border-mintLine bg-mint px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-pine">
            About Us
          </span>
          <h2 className="mb-4 font-display text-3xl font-semibold text-pineDark">
            Caring for {business.shortName}&rsquo;s customers, one order at a time
          </h2>
          <p className="mb-6 text-inkSoft">{business.about}</p>

          <div className="grid grid-cols-3 gap-3.5">
            <div className="rounded-xl border border-mintLine bg-mint/40 p-4 text-center">
              <div className="font-display text-2xl font-semibold text-pineDark">{business.yearsExperience}+</div>
              <div className="text-[11.5px] font-semibold text-inkSoft">Years Serving You</div>
            </div>
            <div className="rounded-xl border border-mintLine bg-mint/40 p-4 text-center">
              <div className="font-display text-2xl font-semibold text-pineDark">{business.happyCustomers}</div>
              <div className="text-[11.5px] font-semibold text-inkSoft">Happy Customers</div>
            </div>
            <div className="rounded-xl border border-mintLine bg-mint/40 p-4 text-center">
              <div className="font-display text-2xl font-semibold text-pineDark">{business.avgDeliveryTime}</div>
              <div className="text-[11.5px] font-semibold text-inkSoft">Avg. Delivery Time</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
