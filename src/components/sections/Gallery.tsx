import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Gallery() {
  return (
    <section id="gallery" className="bg-white py-16">
      <Container>
        <SectionHeading eyebrow="Gallery" title="Inside our store" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {siteConfig.gallery.map((img) => (
            <div key={img.src} className="group relative aspect-square overflow-hidden rounded-xl shadow-sm">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
