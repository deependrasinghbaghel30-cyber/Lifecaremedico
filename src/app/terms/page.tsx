import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: `Terms of Service — ${siteConfig.business.name}`,
};

export default function TermsPage() {
  const { business } = siteConfig;
  return (
    <Container className="max-w-2xl py-16">
      <h1 className="mb-6 font-display text-3xl font-semibold text-pineDark">Terms of Service</h1>
      <div className="space-y-5 text-sm leading-relaxed text-inkSoft">
        <p>
          By using this website or ordering from {business.name}, you agree to the following terms.
        </p>
        <h2 className="pt-2 font-display text-lg font-semibold text-pineDark">Orders &amp; Prescriptions</h2>
        <p>
          Prescription medicines are dispensed only against a valid prescription, verified by our
          licensed pharmacist (Drug License No: {business.licenseNumber}). We reserve the right to
          decline an order if a valid prescription is not provided.
        </p>
        <h2 className="pt-2 font-display text-lg font-semibold text-pineDark">Delivery</h2>
        <p>
          Delivery times shown on this site are estimates, not guarantees, and may vary based on
          location, stock availability, and order volume.
        </p>
        <h2 className="pt-2 font-display text-lg font-semibold text-pineDark">Pricing</h2>
        <p>
          Prices are confirmed by our pharmacist at the time of order and may differ from any estimate
          given informally over WhatsApp before availability is confirmed.
        </p>
        <h2 className="pt-2 font-display text-lg font-semibold text-pineDark">Changes</h2>
        <p>These terms may be updated from time to time without prior notice.</p>
      </div>
    </Container>
  );
}
