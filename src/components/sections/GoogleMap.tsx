import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function GoogleMapSection() {
  const { contact } = siteConfig;

  return (
    <section id="map" className="bg-white py-16">
      <Container>
        <SectionHeading eyebrow="Find Us" title="Get directions" />
        <div className="overflow-hidden rounded-2xl border border-mintLine shadow-sm">
          <iframe
            src={contact.googleMapsEmbedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Store location map"
            className="h-[360px] w-full border-0"
          />
        </div>
        <div className="mt-6 text-center">
          <Button href={contact.googleMapsDirectionsUrl} variant="outline" external>
            Open in Google Maps
          </Button>
        </div>
      </Container>
    </section>
  );
}
