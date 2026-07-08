import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: `Privacy Policy — ${siteConfig.business.name}`,
};

/**
 * Baseline privacy policy. Replace the placeholder paragraphs with
 * store-specific / legally reviewed content before running paid ads —
 * Google Ads and Meta Ads both require a working privacy policy link.
 */
export default function PrivacyPolicyPage() {
  const { business, contact } = siteConfig;
  return (
    <Container className="max-w-2xl py-16">
      <h1 className="mb-6 font-display text-3xl font-semibold text-pineDark">Privacy Policy</h1>
      <div className="space-y-5 text-sm leading-relaxed text-inkSoft">
        <p>
          This Privacy Policy explains how {business.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects and
          uses information when you visit this website or contact us via phone or WhatsApp.
        </p>
        <h2 className="pt-2 font-display text-lg font-semibold text-pineDark">Information We Collect</h2>
        <p>
          When you message us on WhatsApp or call us, we may receive your name, phone number, and any
          details you share about your order (such as a prescription photo or medicine list). We do not
          collect payment card details through this website.
        </p>
        <h2 className="pt-2 font-display text-lg font-semibold text-pineDark">How We Use It</h2>
        <p>
          Information shared with us is used only to fulfil your order, confirm availability, arrange
          delivery, and — where you have not opted out — send occasional order or refill reminders.
        </p>
        <h2 className="pt-2 font-display text-lg font-semibold text-pineDark">Analytics</h2>
        <p>
          This site may use Google Analytics and/or Meta Pixel to understand how visitors use the site.
          These tools collect anonymised usage data and do not receive your prescription or health details.
        </p>
        <h2 className="pt-2 font-display text-lg font-semibold text-pineDark">Contact</h2>
        <p>
          For questions about this policy or to request your data be deleted, contact us at{" "}
          {contact.phoneDisplay} or via WhatsApp.
        </p>
      </div>
    </Container>
  );
}
