import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Pure HTML <details>/<summary> accordion — no client JS needed, fully
 * accessible and keyboard-operable out of the box. Also emits FAQPage
 * structured data, which can earn rich-result snippets in Google search.
 */
export function FAQ() {
  const { faqs } = siteConfig;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <section id="faq" className="bg-white py-16">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="Common Questions" title="Frequently asked questions" />
        <div className="divide-y divide-mintLine overflow-hidden rounded-2xl border border-mintLine">
          {faqs.map((faq) => (
            <details key={faq.question} className="group px-6 py-5 open:bg-mint/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-pineDark marker:content-none">
                {faq.question}
                <span className="ml-2 flex-none text-xl leading-none text-amberDark transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-inkSoft">{faq.answer}</p>
            </details>
          ))}
        </div>
        {/* eslint-disable-next-line react/no-danger */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Container>
    </section>
  );
}
