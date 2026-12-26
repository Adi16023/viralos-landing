import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund and Cancellation Policy",
  description:
    "How to cancel a paid Viralos plan, when a payment can be refunded, and how long a refund takes.",
  alternates: { canonical: "/refunds" },
};

export default function RefundsPage() {
  const mail = <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>;

  return (
    <LegalShell kicker="Viralos" title="Refund and Cancellation Policy" updated={SITE.commerceUpdated}>
      <p>
        This policy covers paid {SITE.name} plans. {SITE.operatorLine} It sits with the{" "}
        <a href="/terms">Terms of Service</a>. Prices are in Indian rupees on the{" "}
        <a href="/pricing">pricing page</a>. The Spark plan is free, so there is nothing to refund.
      </p>

      <h2>1. Free trial</h2>
      <p>
        Plans that list a 14-day trial are not charged during the trial. Cancel before it ends and
        you pay nothing. If you do not cancel, the plan you chose is charged when the trial ends.
      </p>

      <h2>2. Cancelling</h2>
      <p>
        You can cancel at any time by emailing {mail} from the address on your account. Cancelling
        stops the next renewal. Your plan stays active until the end of the period you have paid
        for, and there is no cancellation fee.
      </p>

      <h2>3. When we refund</h2>
      <ul>
        <li>First payment: ask within 7 days of your first payment on a monthly or yearly plan and we refund it in full.</li>
        <li>Charged by mistake: we refund duplicate charges, wrong amounts, and any renewal taken after you cancelled.</li>
        <li>Service not provided: if we could not provide your paid plan because of a fault on our side, we refund the affected part of the period.</li>
      </ul>

      <h2>4. When we do not refund</h2>
      <ul>
        <li>Renewals, and first payments after the 7 days, except for the cases in section 3.</li>
        <li>Unused time after you cancel partway through a paid period.</li>
        <li>Accounts closed for breaking the <a href="/terms">Terms of Service</a>.</li>
      </ul>
      <p>These limits do not remove any right you have under Indian consumer law.</p>

      <h2>5. How to ask, and how long it takes</h2>
      <p>
        Email {mail} with the email address on your account, the payment date, and the amount. Do
        not send card numbers. We reply within 2 business days. An approved refund goes back to the
        original payment method, usually within 5 to 7 business days. Your bank may take longer to
        show it.
      </p>

      <h2>6. Delivery</h2>
      <p>
        {SITE.name} is online software. Nothing is shipped. Access to a paid plan is given online,
        through your account.
      </p>

      <h2>7. Contact</h2>
      <p>
        {mail}, or see the <a href="/contact">Contact</a> page. Updated {SITE.commerceUpdated}.
      </p>
    </LegalShell>
  );
}
