import { siteConfig } from "@/config/site.config";
import { iconMap } from "@/lib/icons";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconCard } from "@/components/ui/Card";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-16">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title={`Why families trust ${siteConfig.business.shortName}`}
          description="Years of serving the neighbourhood with care, accuracy and honesty."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {siteConfig.whyUs.map((item) => (
            <IconCard key={item.title} icon={iconMap[item.icon]} title={item.title} description={item.description} />
          ))}
        </div>
      </Container>
    </section>
  );
}
