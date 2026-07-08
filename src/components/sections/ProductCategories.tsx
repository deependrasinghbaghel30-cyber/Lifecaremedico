import { siteConfig } from "@/config/site.config";
import { iconMap } from "@/lib/icons";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconCard } from "@/components/ui/Card";

export function ProductCategories() {
  return (
    <section id="categories" className="bg-white py-16">
      <Container>
        <SectionHeading
          eyebrow="What We Stock"
          title="Everything your family needs, in one store"
          description="From daily essentials to specialised care — genuine products, always in stock."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {siteConfig.categories.map((cat) => (
            <IconCard
              key={cat.title}
              icon={iconMap[cat.icon]}
              title={cat.title}
              description={cat.description}
              align="center"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
