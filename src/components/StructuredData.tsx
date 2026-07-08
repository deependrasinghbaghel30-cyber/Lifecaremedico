import { buildStructuredData } from "@/lib/seo";

/** Injects Pharmacy/LocalBusiness JSON-LD for local SEO (rich results, Maps). */
export function StructuredData() {
  const data = buildStructuredData();
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
