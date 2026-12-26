import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach Viralos, operated by TECHAUS in Chennai, India.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <LegalShell kicker="Viralos" title="Contact" updated={SITE.commerceUpdated}>
      <p>
        Email us about your account, a plan, a payment, or anything else. We reply within 2
        business days.
      </p>

      <h2>Email</h2>
      <p>
        <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
      </p>

      {SITE.contactPhone && (
        <>
          <h2>Phone</h2>
          <p>
            <a href={`tel:${SITE.contactPhone.replace(/\s/g, "")}`}>{SITE.contactPhone}</a>
          </p>
        </>
      )}

      <h2>Business</h2>
      <p>
        {SITE.legalName} ({SITE.legalForm}), operator of {SITE.name}
        <br />
        {SITE.legalAddress}, India
      </p>

      <h2>Common requests</h2>
      <ul>
        <li>Cancel a plan or ask for a refund: <a href="/refunds">Refund and Cancellation Policy</a>.</li>
        <li>Delete your data: <a href="/data-deletion">Data Deletion</a>.</li>
        <li>How we handle your data: <a href="/privacy">Privacy Policy</a>.</li>
      </ul>
    </LegalShell>
  );
}
