import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ReviewCard } from "./ReviewCard";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16">
      <Container>
        <SectionHeading eyebrow="Testimonials" title="Stories from our customers" />
        <div className="grid gap-5 md:grid-cols-3">
          {siteConfig.testimonials.map((t) => (
            <ReviewCard key={t.name} {...t} />
          ))}
        </div>
      </Container>
    </section>
  );
}
