import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/terms")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.bxim.in/terms" }],
    meta: [
      { property: "og:url", content: "https://www.bxim.in/terms" },
      { property: "og:image", content: "https://www.bxim.in/brand/og-default.png" },
      { title: "Terms & Conditions — BXIM Consultancy" },
      { name: "description", content: "Terms and Conditions governing the use of BXIM Consultancy's website and professional cybersecurity services." },
      { property: "og:title", content: "Terms & Conditions — BXIM Consultancy" },
      { property: "og:description", content: "Terms governing the use of BXIM Consultancy's website and cybersecurity services." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Terms,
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

function Terms() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle="The terms and conditions governing your use of BXIM Consultancy's website and professional cybersecurity services."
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
        <H2>1. Parties and Acceptance</H2>
        <P>
          These Terms and Conditions (<strong className="text-foreground">"Terms"</strong>) constitute a legally binding agreement between <strong className="text-foreground">BXIM Consultancy Private Limited</strong> (CIN: U72900DL2023PTC409614; GSTIN: 07AALCB3545M1ZB; registered at JP Gupta, 74, Krishna Nagar, Anarkali Colony South, New Delhi, East Delhi, Delhi – 110051, India) (<strong className="text-foreground">"BXIM"</strong>, <strong className="text-foreground">"we"</strong>, <strong className="text-foreground">"us"</strong>, or <strong className="text-foreground">"our"</strong>) and any individual or entity (<strong className="text-foreground">"you"</strong>, <strong className="text-foreground">"Client"</strong>, or <strong className="text-foreground">"User"</strong>) who accesses our website at <A href="https://bxim.in">bxim.in</A> or engages BXIM for professional cybersecurity consulting services.
        </P>
        <P>
          By accessing our website, submitting a contact form, booking a consultation, or entering into a service agreement with BXIM, you confirm that you have read, understood, and agree to be bound by these Terms and our <A href="/privacy-policy">Privacy Policy</A>. If you do not agree, please do not use our website or engage our services.
        </P>
        <P>
          If you are accessing our website or engaging services on behalf of an organization, you represent that you have the authority to bind that organization to these Terms.
        </P>

        {/* 2 */}
        <H2>2. Description of Services</H2>
        <P>BXIM provides professional cybersecurity consulting services, which may include:</P>
        <UL>
          <LI>ISO 27001 Information Security Management System (ISMS) gap assessment and audit readiness support</LI>
          <LI>AWS cloud security configuration review and architecture assessment</LI>
          <LI>Web application security review aligned with OWASP methodology</LI>
          <LI>Infrastructure and network security review</LI>
          <LI>Security consultation, advisory, and strategic roadmap services</LI>
          <LI>Security monitoring setup and detection engineering assistance</LI>
          <LI>Risk assessment, threat modeling, and remediation support</LI>
          <LI>Security policy, Standard Operating Procedure (SOP), and compliance documentation</LI>
          <LI>Technical troubleshooting and incident support</LI>
        </UL>
        <P>
          The specific scope, deliverables, timelines, and commercial terms for each engagement are set out in a written Engagement Agreement or Statement of Work (SOW), which takes precedence over these general Terms in the event of any conflict.
        </P>

        {/* 3 — CRITICAL for security company */}
        <H2>3. Authorization-Only Operations</H2>

        <H3>3.1 Explicit Written Authorization Required</H3>
        <P>
          <strong className="text-foreground">BXIM operates exclusively on an authorization-only basis.</strong> We will not perform any security assessment, penetration test, vulnerability scan, cloud configuration review, or any other active security testing or inspection of any system, network, application, cloud environment, or digital asset without prior explicit written authorization from a person with legal authority to grant such access.
        </P>
        <P>
          All engagements involving access to client systems, data, or environments require a duly signed Engagement Agreement or Rules of Engagement document that clearly defines the authorized scope, systems in scope, testing methodologies permitted, and authorized time windows.
        </P>

        <H3>3.2 Client Responsibility for Authorization</H3>
        <P>
          By engaging BXIM for any active assessment service, you represent and warrant that:
        </P>
        <UL>
          <LI>You are the lawful owner of, or have been expressly authorized in writing by the owner of, all systems and assets within the agreed engagement scope</LI>
          <LI>No third-party systems (including shared hosting, third-party SaaS, or upstream service providers) are included in scope without their express written consent</LI>
          <LI>The authorized scope will not include systems or services owned or operated by any party other than the Client, unless such parties have provided written consent that you hold and can produce on request</LI>
        </UL>
        <P>
          Any misrepresentation of authorization will render the engagement void. BXIM will retain payment for work performed to date and shall not be liable for any consequences arising from unauthorized access facilitated by the Client's misrepresentation.
        </P>

        <H3>3.3 BXIM's Right to Pause or Terminate</H3>
        <P>
          BXIM reserves the right to immediately pause or terminate any assessment if, at any point, it appears that the assessment may inadvertently reach systems outside the authorized scope, or if BXIM has reason to believe the authorization provided is incomplete or inaccurate. In such cases, BXIM will notify the Client before resuming.
        </P>

        {/* 4 */}
        <H2>4. Use of Website</H2>

        <H3>4.1 Permitted Use</H3>
        <P>
          You may use the BXIM website solely for lawful purposes — to learn about our services, submit enquiries, book consultations, and access published content. You must not use our website in any manner that:
        </P>
        <UL>
          <LI>Violates any applicable Indian or international law or regulation</LI>
          <LI>Is fraudulent, misleading, or deceptive</LI>
          <LI>Transmits unauthorized advertising, spam, or unsolicited communications</LI>
          <LI>Attempts to gain unauthorized access to any part of the website, server, or associated systems</LI>
          <LI>Introduces viruses, malware, or other harmful code</LI>
          <LI>Disrupts, degrades, or overloads the website's infrastructure</LI>
          <LI>Scrapes, crawls, or extracts content using automated means without our prior written consent</LI>
        </UL>

        <H3>4.2 Website Availability</H3>
        <P>
          We aim to keep the website available at all times, but we do not guarantee uninterrupted or error-free access. We reserve the right to suspend, modify, or discontinue any part of the website at any time without notice. We shall not be liable for any loss or inconvenience arising from website unavailability.
        </P>

        {/* 5 */}
        <H2>5. Intellectual Property</H2>

        <H3>5.1 BXIM's Intellectual Property</H3>
        <P>
          All content on this website — including but not limited to text, articles, blog posts, graphics, logos, icons, images, service descriptions, methodologies, and software — is the exclusive property of BXIM Consultancy Private Limited or its licensors, and is protected by applicable copyright, trademark, and intellectual property laws.
        </P>
        <P>
          You may not reproduce, copy, distribute, modify, display, republish, or commercially exploit any content from this website without our prior written permission.
        </P>

        <H3>5.2 Engagement Deliverables</H3>
        <P>
          Upon full payment of the agreed fees, BXIM grants the Client a non-exclusive, non-transferable license to use the deliverables (e.g., security assessment reports, documentation packs) strictly for the Client's internal business purposes.
        </P>
        <P>
          Underlying methodologies, templates, tools, and frameworks used or developed by BXIM to produce deliverables remain the exclusive intellectual property of BXIM, regardless of payment or delivery.
        </P>
        <P>
          Clients may not share, publish, resell, or distribute BXIM's deliverables to third parties without prior written consent.
        </P>

        <H3>5.3 Client Data and Materials</H3>
        <P>
          All data, documentation, credentials, and materials provided by the Client to BXIM for the purpose of an engagement remain the Client's property. BXIM will handle all such materials with strict confidentiality under the terms of the applicable NDA or Engagement Agreement.
        </P>

        {/* 6 */}
        <H2>6. Confidentiality</H2>
        <P>
          Both parties acknowledge that during the course of an engagement, they may have access to confidential and proprietary information belonging to the other party, including but not limited to technical configurations, security findings, business strategies, and client identity.
        </P>
        <P>
          Both parties agree to hold all such information in strict confidence, not to disclose it to any third party without prior written consent, and to use it only for the purposes of fulfilling the engagement. This obligation survives the termination of any engagement by a minimum of three (3) years, or as otherwise specified in the Engagement Agreement.
        </P>
        <P>
          BXIM will not disclose the identity of clients, the existence of engagements, or any findings to any third party without the Client's written consent, except as required by applicable law or court order.
        </P>

        {/* 7 */}
        <H2>7. Client Responsibilities</H2>
        <P>Clients engaging BXIM for services are responsible for:</P>
        <UL>
          <LI>Providing timely access to systems, documentation, personnel, and information necessary for the engagement</LI>
          <LI>Ensuring all required authorizations for BXIM's access are in place before work commences</LI>
          <LI>Notifying BXIM of any regulatory, contractual, or operational constraints that may affect the engagement scope</LI>
          <LI>Designating a primary point of contact with decision-making authority for the engagement</LI>
          <LI>Reviewing and acknowledging findings, and implementing remediation steps based on BXIM's guidance</LI>
          <LI>Making payments in accordance with the agreed payment schedule</LI>
          <LI>Ensuring that BXIM's engagement does not inadvertently violate any agreement the Client has with third-party service providers</LI>
        </UL>

        {/* 8 */}
        <H2>8. Disclaimers and Warranties</H2>

        <H3>8.1 No Guarantee of Security</H3>
        <P>
          BXIM provides advisory and assessment services based on professional expertise, industry-recognized methodologies, and information available at the time of the engagement. <strong className="text-foreground">BXIM does not guarantee or warrant that its services will identify all security vulnerabilities, risks, or threats, or that systems assessed will be free from security incidents or breaches following the engagement.</strong>
        </P>
        <P>
          Cybersecurity is a dynamic field. New threats, vulnerabilities, and attack techniques emerge continuously. BXIM's findings reflect the security posture at the time of assessment only.
        </P>

        <H3>8.2 Website Content</H3>
        <P>
          The content on our website is provided for general informational purposes only. While we strive for accuracy, BXIM makes no representations or warranties — express or implied — regarding the completeness, accuracy, or reliability of the information on this website. Website content does not constitute professional security advice.
        </P>

        <H3>8.3 "As Is" Basis</H3>
        <P>
          This website and any free resources or tools provided on it are offered on an "as is" and "as available" basis without warranties of any kind, to the maximum extent permitted by applicable law.
        </P>

        {/* 9 */}
        <H2>9. Limitation of Liability</H2>
        <P>
          To the maximum extent permitted by applicable law:
        </P>
        <UL>
          <LI>BXIM's total aggregate liability to any Client arising out of or in connection with an engagement shall not exceed the total fees paid by that Client to BXIM in the three (3) months preceding the event giving rise to the claim.</LI>
          <LI>BXIM shall not be liable for any indirect, incidental, special, consequential, or punitive damages — including loss of profits, loss of data, business interruption, loss of goodwill, or reputational harm — even if BXIM has been advised of the possibility of such damages.</LI>
          <LI>BXIM shall not be liable for any security incident, data breach, or system compromise that occurs: (a) after the engagement has concluded; (b) on systems outside the agreed engagement scope; or (c) arising from the Client's failure to implement recommended remediations.</LI>
          <LI>BXIM shall not be liable for the actions or omissions of third-party service providers used in connection with the engagement.</LI>
        </UL>
        <P>
          Nothing in these Terms excludes or limits BXIM's liability for fraud, willful misconduct, gross negligence, or for any liability that cannot be excluded by law.
        </P>

        {/* 10 */}
        <H2>10. Indemnification</H2>
        <P>
          You agree to indemnify, defend, and hold harmless BXIM, its directors, officers, employees, and agents from and against any claims, damages, penalties, losses, liabilities, and expenses (including reasonable legal fees) arising from:
        </P>
        <UL>
          <LI>Your breach of any provision of these Terms</LI>
          <LI>Your misrepresentation of authorization for systems or assets assessed</LI>
          <LI>Your violation of any applicable law in connection with your use of our services</LI>
          <LI>Any third-party claim arising from unauthorized access facilitated by your misrepresentation</LI>
          <LI>Your failure to implement security remediations recommended by BXIM, resulting in a security incident</LI>
        </UL>

        {/* 11 */}
        <H2>11. Payment Terms</H2>
        <P>
          Commercial terms for paid engagements are specified in the applicable Engagement Agreement or SOW. General payment conditions include:
        </P>
        <UL>
          <LI>Invoices are due within the period stated on the invoice (typically 15 days net)</LI>
          <LI>All amounts are exclusive of applicable GST, which will be charged at the prevailing rate</LI>
          <LI>Overdue amounts may attract interest at 1.5% per month from the due date</LI>
          <LI>BXIM reserves the right to suspend or withhold services for overdue accounts without liability</LI>
          <LI>All fees are stated in Indian Rupees (INR) unless otherwise agreed in writing</LI>
        </UL>

        {/* 12 */}
        <H2>12. Term and Termination</H2>
        <P>
          These Terms remain in force for as long as you use our website or engage BXIM's services. Either party may terminate an engagement by providing written notice as specified in the Engagement Agreement.
        </P>
        <P>
          Upon termination of an engagement, the following provisions survive: Sections 3 (Authorization), 5 (Intellectual Property), 6 (Confidentiality), 9 (Limitation of Liability), 10 (Indemnification), 13 (Dispute Resolution), and 14 (Governing Law).
        </P>
        <P>
          BXIM reserves the right to terminate access to its website for any user who violates these Terms.
        </P>

        {/* 13 */}
        <H2>13. Dispute Resolution</H2>

        <H3>13.1 Informal Resolution</H3>
        <P>
          In the event of any dispute arising out of or in connection with these Terms or any engagement, both parties agree to first attempt to resolve the matter through good-faith negotiation. Either party may initiate this process by giving written notice to the other describing the dispute and the resolution sought. The parties will meet (in person or virtually) within 15 business days of such notice to attempt resolution.
        </P>

        <H3>13.2 Arbitration</H3>
        <P>
          If the dispute is not resolved within 30 days of the initial notice, either party may refer it to binding arbitration in accordance with the <strong className="text-foreground">Arbitration and Conciliation Act, 1996</strong> (as amended). The arbitration shall be:
        </P>
        <UL>
          <LI>Conducted by a sole arbitrator mutually agreed upon by both parties, or appointed by a court of competent jurisdiction if the parties cannot agree</LI>
          <LI>Held in <strong className="text-foreground">New Delhi, India</strong></LI>
          <LI>Conducted in the <strong className="text-foreground">English language</strong></LI>
          <LI>Subject to Indian procedural law</LI>
        </UL>
        <P>
          The arbitration award shall be final and binding on both parties.
        </P>

        <H3>13.3 Interim Relief</H3>
        <P>
          Nothing in this Section prevents either party from seeking interim or injunctive relief from a court of competent jurisdiction where necessary to prevent irreparable harm.
        </P>

        {/* 14 */}
        <H2>14. Governing Law and Jurisdiction</H2>
        <P>
          These Terms and any disputes arising out of or in connection with them are governed by and construed in accordance with the laws of <strong className="text-foreground">India</strong>, without regard to conflict of law principles.
        </P>
        <P>
          Subject to the arbitration clause in Section 13, any legal proceedings relating to these Terms shall be subject to the exclusive jurisdiction of the courts of <strong className="text-foreground">New Delhi, India</strong>.
        </P>

        {/* 15 */}
        <H2>15. Modifications to Terms</H2>
        <P>
          BXIM reserves the right to modify these Terms at any time. Updated Terms will be posted at <A href="/terms">bxim.in/terms</A> with a revised effective date. For material changes, we will endeavour to notify active clients by email.
        </P>
        <P>
          Continued use of our website or services after the effective date of revised Terms constitutes your acceptance of the changes. If you do not agree to the revised Terms, please discontinue use of our services and notify us at <A href="mailto:info@bxim.in">info@bxim.in</A>.
        </P>

        {/* 16 */}
        <H2>16. Severability</H2>
        <P>
          If any provision of these Terms is found to be invalid, unlawful, or unenforceable by a court of competent jurisdiction, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall continue in full force and effect.
        </P>

        {/* 17 */}
        <H2>17. Waiver</H2>
        <P>
          No failure or delay by BXIM in exercising any right, power, or privilege under these Terms shall operate as a waiver of that right. No single or partial exercise of any right, power, or privilege shall preclude its further exercise or the exercise of any other right.
        </P>

        {/* 18 */}
        <H2>18. Entire Agreement</H2>
        <P>
          These Terms, together with our Privacy Policy, Refund and Cancellation Policy, and any applicable Engagement Agreement or Statement of Work, constitute the entire agreement between you and BXIM with respect to the subject matter herein, and supersede all prior communications, representations, and agreements, whether written or oral.
        </P>

        {/* 19 */}
        <H2>19. Force Majeure</H2>
        <P>
          BXIM shall not be liable for delays or failures in performing its obligations under these Terms to the extent that such delays or failures result from causes beyond its reasonable control, including but not limited to acts of God, natural disasters, civil unrest, government actions, internet or infrastructure outages, epidemics, or pandemics. BXIM will promptly notify the Client of any such circumstance and will use reasonable efforts to resume performance as soon as practicable.
        </P>

        {/* 20 */}
        <H2>20. Contact</H2>
        <P>For questions about these Terms, or to report a concern, please contact:</P>
        <div className="glass rounded-xl p-6 mt-4 space-y-2 text-sm">
          <p><span className="text-muted-foreground">Company:</span> <strong className="text-foreground">BXIM Consultancy Private Limited</strong></p>
          <p><span className="text-muted-foreground">CIN:</span> <span className="text-foreground">U72900DL2023PTC409614</span></p>
          <p><span className="text-muted-foreground">Email:</span> <A href="mailto:info@bxim.in">info@bxim.in</A></p>
          <p><span className="text-muted-foreground">Phone:</span> <A href="tel:+918588080901">+91 8588080901</A></p>
          <p><span className="text-muted-foreground">Address:</span> <span className="text-foreground">JP Gupta, 74, Krishna Nagar, Anarkali Colony South, New Delhi, East Delhi, Delhi – 110051, India</span></p>
        </div>
      </section>
    </PageShell>
  );
}
