import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS = [
  {
    title: "Send your list or prescription",
    description: "Message us on WhatsApp with a photo of your prescription or a text list of what you need.",
  },
  {
    title: "Pharmacist confirms availability",
    description: "Our pharmacist checks stock and confirms the price — no surprises at delivery.",
  },
  {
    title: "We pack it carefully",
    description: "Every order is packed and double-checked against your prescription before dispatch.",
  },
  {
    title: "Delivered to your door",
    description: `Pay on delivery or online. Most orders arrive within ${siteConfig.business.avgDeliveryTime}.`,
  },
];

export function HomeDelivery() {
  return (
    <section id="delivery" className="py-16">
      <Container>
        <div className="rounded-3xl bg-pine px-7 py-11">
          <SectionHeading
            light
            eyebrow="Home Delivery"
            title="Medicines at your door in 4 simple steps"
            description="No app to download. No account to create. Just WhatsApp."
          />
          <div className="grid gap-6 md:grid-cols-4">
            {STEPS.map((step, i) => (
              <div key={step.title}>
                <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-amber font-display text-lg font-bold text-pineDark">
                  {i + 1}
                </div>
                <h3 className="mb-1 font-bold text-white">{step.title}</h3>
                <p className="text-[13.5px] text-white/70">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button href={getWhatsAppLink("delivery")} variant="whatsapp" icon={MessageCircle} external>
              Request Home Delivery on WhatsApp
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
