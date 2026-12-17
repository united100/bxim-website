import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/refund-policy")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.bxim.in/refund-policy" }],
    meta: [
      { property: "og:url", content: "https://www.bxim.in/refund-policy" },
      { property: "og:image", content: "https://www.bxim.in/brand/og-default.png" },
      { title: "Refund & Cancellation Policy — BXIM Consultancy" },
      { name: "description", content: "Refund and Cancellation Policy for services provided by BXIM Consultancy Private Limited." },
      { property: "og:title", content: "Refund & Cancellation Policy — BXIM Consultancy" },
      { property: "og:description", content: "Cancellation, rescheduling, and refund terms for BXIM Consultancy services." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Refund,
});

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-2xl font-display font-bold text-foreground mt-14 mb-4 pb-3 border-b border-border/40">
    {children}
  </h2>
);
const H3 = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-lg font-display font-semibold text-foreground mt-7 mb-3">{children}</h3>
);
const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-muted-foreground leading-relaxed mb-4">{children}</p>
);
const UL = ({ children }: { children: React.ReactNode }) => (
  <ul className="list-disc list-outside ml-5 space-y-2 text-muted-foreground leading-relaxed mb-4">{children}</ul>
);
const LI = ({ children }: { children: React.ReactNode }) => <li>{children}</li>;
const A  = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="text-accent underline underline-offset-2 hover:opacity-80">{children}</a>
);

function Refund() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        title="Refund & Cancellation Policy"
        subtitle="Our terms for cancellations, rescheduling, and refunds for BXIM Consultancy engagements."
      />

      <section className="max-w-3xl mx-auto px-6 py-16">
        {/* Meta */}
        <div className="glass rounded-xl px-6 py-4 mb-10 flex flex-wrap gap-6 text-sm">
          <div>
            <span className="text-muted-foreground">Effective date:</span>{" "}
            <span className="font-medium text-foreground">22 May 2025</span>
          </div>
          <div>
            <span className="text-muted-foreground">Last updated:</span>{" "}
            <span className="font-medium text-foreground">22 May 2025</span>
          </div>
          <div>
            <span className="text-muted-foreground">Version:</span>{" "}
            <span className="font-medium text-foreground">1.0</span>
          </div>
        </div>

        {/* 1 */}
        <H2>1. Introduction</H2>
        <P>
          This Refund and Cancellation Policy applies to all services provided by <strong className="text-foreground">BXIM Consultancy Private Limited</strong> (CIN: U72900DL2023PTC409614), a cybersecurity consulting firm registered in New Delhi, India (<strong className="text-foreground">"BXIM"</strong>, <strong className="text-foreground">"we"</strong>, <strong className="text-foreground">"us"</strong>, or <strong className="text-foreground">"our"</strong>).
        </P>
        <P>
          Because cybersecurity consulting involves specialized professional effort that begins immediately upon engagement, our refund terms reflect the time-bound, expertise-driven nature of the work. We encourage prospective clients to review the scope of services carefully before payment.
        </P>

        {/* 2 */}
        <H2>2. Free Consultation Calls</H2>
        <P>
          BXIM offers an initial free consultation call (typically 30 minutes) for prospective clients to discuss their security requirements. No payment is involved in booking a free consultation.
        </P>

        <H3>2.1 Cancellation by Client</H3>
        <UL>
          <LI><strong className="text-foreground">More than 24 hours before:</strong> Cancellations or rescheduling requests made more than 24 hours before the scheduled time are accepted with no consequences. You may reschedule using the Calendly link or by emailing us.</LI>
          <LI><strong className="text-foreground">Less than 24 hours before:</strong> Late cancellations are noted, but given no payment is involved, there is no financial penalty. However, repeated last-minute cancellations may affect our ability to schedule future calls.</LI>
          <LI><strong className="text-foreground">No-show:</strong> If you do not attend the scheduled call without prior notice, we may request a brief confirmation before rescheduling.</LI>
        </UL>

        <H3>2.2 Cancellation by BXIM</H3>
        <P>
          If BXIM needs to cancel or reschedule a free consultation call due to unforeseen circumstances, we will notify you as soon as possible and offer an alternative time at your convenience.
        </P>

        {/* 3 */}
        <H2>3. Paid Engagements — Overview</H2>
        <P>
          Paid services include, but are not limited to:
        </P>
        <UL>
          <LI>ISO 27001 Audit Readiness Support</LI>
          <LI>AWS Cloud Security Review</LI>
          <LI>Web Application Security Review</LI>
          <LI>Infrastructure Security Review</LI>
          <LI>Security Consultation (advisory retainer or project basis)</LI>
          <LI>Policy and Compliance Documentation</LI>
          <LI>Risk Assessment and Remediation Support</LI>
        </UL>
        <P>
          All paid engagements are governed by a written Engagement Agreement or Statement of Work (SOW) signed by both parties prior to commencement. Payment terms, deliverables, timelines, and scope are defined therein. This Refund and Cancellation Policy supplements those agreements.
        </P>

        {/* 4 */}
        <H2>4. Cancellation by Client — Paid Engagements</H2>

        <H3>4.1 Before Commencement of Work</H3>
        <P>
          If you cancel a paid engagement before any work has commenced (i.e., before the project kickoff meeting or before BXIM has begun any access, research, or document review):
        </P>
        <UL>
          <LI>A <strong className="text-foreground">full refund</strong> of any advance payment will be issued, less any applicable payment gateway or bank processing charges (typically 2–3%).</LI>
          <LI>Cancellation must be communicated in writing via email to <A href="mailto:info@bxim.in">info@bxim.in</A>.</LI>
          <LI>Refunds will be processed within <strong className="text-foreground">7–10 business days</strong> of confirmation.</LI>
        </UL>

        <H3>4.2 After Commencement — Work in Progress</H3>
        <P>
          If work has commenced at the time of cancellation:
        </P>
        <UL>
          <LI>A <strong className="text-foreground">pro-rata refund</strong> will be calculated based on the percentage of work completed relative to the total scope of the engagement at the time of cancellation notice.</LI>
          <LI>BXIM will document the percentage of work completed and share this assessment with the client in writing.</LI>
          <LI>Any non-recoverable third-party costs incurred on behalf of the client (e.g., licensed tools, external certifications) will be deducted from the refundable amount.</LI>
          <LI>Partial deliverables (e.g., interim reports, preliminary findings) produced up to the point of cancellation will be provided to the client.</LI>
        </UL>

        <H3>4.3 After Delivery of Final Deliverables</H3>
        <P>
          Once the final deliverable (e.g., security assessment report, ISO readiness documentation pack, cloud security findings report) has been delivered to the client:
        </P>
        <UL>
          <LI><strong className="text-foreground">No refund</strong> will be issued for completed and delivered work.</LI>
          <LI>If the client believes the delivered work does not meet the agreed scope, the matter will first be addressed through our quality review and dispute resolution process (see Section 8).</LI>
        </UL>

        {/* 5 */}
        <H2>5. Cancellation by BXIM</H2>
        <P>
          BXIM reserves the right to cancel or terminate an engagement under the following circumstances:
        </P>
        <UL>
          <LI><strong className="text-foreground">Client non-cooperation:</strong> If the client fails to provide required access, documentation, or information within the agreed timeline despite reasonable follow-up, causing the engagement to stall for more than 30 consecutive days.</LI>
          <LI><strong className="text-foreground">Scope misrepresentation:</strong> If the client materially misrepresents the nature, size, or scope of the systems or environment to be assessed.</LI>
          <LI><strong className="text-foreground">Ethical concerns:</strong> If, during the engagement, BXIM discovers that the work would involve unauthorized access to third-party systems or activities that violate applicable laws.</LI>
          <LI><strong className="text-foreground">Force majeure:</strong> Events beyond BXIM's reasonable control (natural disaster, government action, infrastructure failure) preventing delivery.</LI>
        </UL>
        <P>
          Where BXIM cancels for reasons attributable to BXIM (e.g., force majeure, BXIM's inability to deliver), a pro-rata refund for unperformed work will be issued within 10 business days.
        </P>
        <P>
          Where cancellation is attributable to the client (e.g., non-cooperation, misrepresentation), payment for work completed to date will be retained and no additional amounts will be refunded.
        </P>

        {/* 6 */}
        <H2>6. Non-Refundable Items</H2>
        <P>The following are expressly non-refundable in all circumstances:</P>
        <UL>
          <LI>Completed and delivered security assessment reports, findings documents, or deliverables</LI>
          <LI>ISO 27001 documentation packs once provided to the client</LI>
          <LI>Completed advisory sessions, workshops, or training sessions</LI>
          <LI>Work performed under a time-and-materials or retainer model for hours already expended</LI>
          <LI>Payment processing fees charged by third-party gateways</LI>
          <LI>Costs of licensed tools, third-party services, or disbursements procured on the client's behalf with prior written approval</LI>
          <LI>Initial mobilization or onboarding fees (if specified in the Engagement Agreement)</LI>
        </UL>

        {/* 7 */}
        <H2>7. How to Request a Refund</H2>
        <P>To request a cancellation or refund, please:</P>
        <UL>
          <LI>Send a written request to <A href="mailto:info@bxim.in">info@bxim.in</A> with the subject line: <strong className="text-foreground">"Refund Request — [Your Name / Company Name]"</strong></LI>
          <LI>Include: your full name, company name, engagement reference or invoice number, reason for cancellation, and bank account details for refund transfer (NEFT/IMPS within India; SWIFT for international)</LI>
          <LI>We will acknowledge your request within <strong className="text-foreground">2 business days</strong> and provide a decision within <strong className="text-foreground">7 business days</strong></LI>
          <LI>Approved refunds will be processed to the original payment source or via bank transfer within <strong className="text-foreground">10 business days</strong> of approval</LI>
        </UL>

        {/* 8 */}
        <H2>8. Quality Issues and Dispute Resolution</H2>
        <P>
          If you believe a delivered engagement does not meet the agreed scope or quality standards, we encourage you to raise a formal quality concern before requesting a refund:
        </P>
        <UL>
          <LI>Email <A href="mailto:info@bxim.in">info@bxim.in</A> with specific details of the shortfall</LI>
          <LI>BXIM will review the concern and respond within <strong className="text-foreground">5 business days</strong></LI>
          <LI>Where valid, BXIM will at its option: (a) provide additional work to remedy the shortfall at no extra cost, or (b) issue a partial credit or refund proportionate to the deficiency</LI>
        </UL>
        <P>
          If the matter cannot be resolved amicably, it shall be referred to arbitration under the Arbitration and Conciliation Act, 1996, conducted in New Delhi, India, in English.
        </P>

        {/* 9 */}
        <H2>9. Payment Terms</H2>
        <P>
          Unless otherwise specified in the Engagement Agreement:
        </P>
        <UL>
          <LI>50% advance payment is required before commencement of any paid engagement</LI>
          <LI>The remaining 50% is due upon delivery of the final report or completion of the agreed scope</LI>
          <LI>Payments are accepted via bank transfer (NEFT/IMPS/RTGS), UPI, or other methods as agreed</LI>
          <LI>GST at applicable rates will be added to all invoices (GSTIN: 07AALCB3545M1ZB)</LI>
          <LI>Overdue invoices may attract interest at 1.5% per month after a 15-day grace period</LI>
        </UL>

        {/* 10 */}
        <H2>10. Changes to This Policy</H2>
        <P>
          We may revise this Refund and Cancellation Policy from time to time. The updated policy will be published at <A href="/refund-policy">bxim.in/refund-policy</A> with a revised date. Changes do not apply retroactively to engagements already in progress; the policy in effect at the time of engagement commencement will govern.
        </P>

        {/* 11 */}
        <H2>11. Contact</H2>
        <div className="glass rounded-xl p-6 mt-4 space-y-2 text-sm">
          <p><span className="text-muted-foreground">Company:</span> <strong className="text-foreground">BXIM Consultancy Private Limited</strong></p>
          <p><span className="text-muted-foreground">Email:</span> <A href="mailto:info@bxim.in">info@bxim.in</A></p>
          <p><span className="text-muted-foreground">Phone:</span> <A href="tel:+918588080901">+91 8588080901</A></p>
          <p><span className="text-muted-foreground">Address:</span> <span className="text-foreground">JP Gupta, 74, Krishna Nagar, Anarkali Colony South, New Delhi, East Delhi, Delhi – 110051</span></p>
        </div>
      </section>
    </PageShell>
  );
}
