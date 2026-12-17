import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import { H2, H3, P, UL, LI, A, LegalLayout, legalBox } from "@/components/Legal";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.bxim.in/privacy-policy" }],
    meta: [
      { property: "og:url", content: "https://www.bxim.in/privacy-policy" },
      { property: "og:image", content: "https://www.bxim.in/brand/og-default.png" },
      { title: "Privacy Policy — BXIM Consultancy" },
      { name: "description", content: "Privacy Policy for BXIM Consultancy Private Limited. Learn how we collect, use, and protect your personal information." },
      { property: "og:title", content: "Privacy Policy — BXIM Consultancy" },
      { property: "og:description", content: "How BXIM Consultancy Private Limited collects, uses, and protects personal information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacy,
});

/* ─── shared prose helpers ─── */
function Privacy() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How BXIM Consultancy Private Limited collects, uses, stores, and protects your personal information."
      />

      <LegalLayout current="/privacy-policy">
        {/* Meta */}
        <div className={`${legalBox} px-6 py-4 mb-10 flex flex-wrap gap-6 text-sm`}>
          <div>
            <span className="text-muted-foreground">Effective date:</span>{" "}
            <span className="font-medium text-navy">22 May 2025</span>
          </div>
          <div>
            <span className="text-muted-foreground">Last updated:</span>{" "}
            <span className="font-medium text-navy">22 May 2025</span>
          </div>
          <div>
            <span className="text-muted-foreground">Version:</span>{" "}
            <span className="font-medium text-navy">1.0</span>
          </div>
        </div>

        {/* 1 */}
        <H2>1. Introduction</H2>
        <P>
          BXIM Consultancy Private Limited (<strong className="text-navy">"BXIM"</strong>, <strong className="text-navy">"we"</strong>, <strong className="text-navy">"us"</strong>, or <strong className="text-navy">"our"</strong>), a company incorporated under the Companies Act, 2013, with CIN <strong className="text-navy">U72900DL2023PTC409614</strong> and GSTIN <strong className="text-navy">07AALCB3545M1ZB</strong>, registered at JP Gupta, 74, Krishna Nagar, Anarkali Colony South, New Delhi — 110051, India, is committed to safeguarding the privacy of every individual who visits our website or engages with our services.
        </P>
        <P>
          This Privacy Policy explains what personal data we collect, why we collect it, how we use and protect it, and the rights you have regarding your data. This policy applies to our website at <strong className="text-navy">bxim.in</strong> and all services provided by BXIM Consultancy.
        </P>
        <P>
          By using our website or contacting us, you acknowledge that you have read, understood, and agreed to this Privacy Policy. If you do not agree, please discontinue using our website or services.
        </P>

        {/* 2 */}
        <H2>2. Applicable Laws</H2>
        <P>This policy is governed by and construed in accordance with:</P>
        <UL>
          <LI>The Information Technology Act, 2000 (as amended)</LI>
          <LI>The Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011</LI>
          <LI>The Digital Personal Data Protection Act, 2023 (DPDP Act)</LI>
          <LI>Any other applicable Indian laws relating to privacy and data protection</LI>
        </UL>

        {/* 3 */}
        <H2>3. Information We Collect</H2>

        <H3>3.1 Information You Provide Directly</H3>
        <P>We collect personal information when you:</P>
        <UL>
          <LI>Submit a contact form or enquiry form on our website</LI>
          <LI>Book a consultation through Calendly or our booking form</LI>
          <LI>Send us an email at info@bxim.in</LI>
          <LI>Contact us via WhatsApp or telephone</LI>
          <LI>Engage us for a paid cybersecurity consulting service</LI>
        </UL>
        <P>The categories of personal data collected include:</P>
        <UL>
          <LI><strong className="text-navy">Identity data:</strong> Full name, job title, designation</LI>
          <LI><strong className="text-navy">Contact data:</strong> Email address, phone number, WhatsApp number</LI>
          <LI><strong className="text-navy">Business data:</strong> Company name, industry, company size, website URL</LI>
          <LI><strong className="text-navy">Engagement data:</strong> Service requirements, security concerns, preferred consultation date and time</LI>
          <LI><strong className="text-navy">Communication data:</strong> Content of emails, messages, and meeting notes</LI>
          <LI><strong className="text-navy">Financial data:</strong> Invoice and payment details (processed via third-party payment processors; we do not store card or bank account numbers)</LI>
        </UL>

        <H3>3.2 Information Collected Automatically</H3>
        <P>When you visit our website, we may automatically collect:</P>
        <UL>
          <LI><strong className="text-navy">Technical data:</strong> IP address, browser type, browser version, device type, operating system</LI>
          <LI><strong className="text-navy">Usage data:</strong> Pages visited, time spent on pages, referring URLs, links clicked</LI>
          <LI><strong className="text-navy">Cookie data:</strong> As described in Section 9 of this policy</LI>
        </UL>

        <H3>3.3 Sensitive Personal Data or Information (SPDI)</H3>
        <P>
          As a cybersecurity consultancy, the nature of our work may involve access to client systems and documentation that could contain sensitive information. Any such access is strictly scoped to the agreed engagement, subject to a separate written authorization and Non-Disclosure Agreement (NDA), and handled according to the confidentiality obligations in our engagement contracts. We do not collect SPDI through our website forms.
        </P>

        {/* 4 */}
        <H2>4. How We Use Your Information</H2>
        <P>We use collected personal data for the following lawful purposes:</P>
        <UL>
          <LI><strong className="text-navy">Service delivery:</strong> To respond to enquiries, deliver contracted security consulting services, and fulfil engagement obligations</LI>
          <LI><strong className="text-navy">Consultation scheduling:</strong> To book, confirm, and manage consultation appointments</LI>
          <LI><strong className="text-navy">Communications:</strong> To send service-related communications, updates, and reports</LI>
          <LI><strong className="text-navy">Legal compliance:</strong> To maintain records required under Indian law, including the Companies Act and GST regulations</LI>
          <LI><strong className="text-navy">Security and fraud prevention:</strong> To protect our website, systems, and users from unauthorized access</LI>
          <LI><strong className="text-navy">Website improvement:</strong> To understand how visitors use our website and improve content and user experience</LI>
          <LI><strong className="text-navy">Marketing (with consent):</strong> To send service updates or cybersecurity insights where you have given explicit consent; you may withdraw consent at any time</LI>
        </UL>
        <P>
          We process your personal data only where we have a lawful basis to do so: performance of a contract, compliance with a legal obligation, legitimate interests, or your explicit consent.
        </P>

        {/* 5 */}
        <H2>5. Data Sharing and Disclosure</H2>

        <H3>5.1 We Do Not Sell Your Data</H3>
        <P>
          We do not sell, rent, trade, or transfer your personal information to any third party for commercial, marketing, or advertising purposes under any circumstances.
        </P>

        <H3>5.2 Third-Party Service Providers</H3>
        <P>
          We share personal data only with trusted third-party service providers who assist us in operating our website and delivering services, strictly on a need-to-know basis and under data processing terms:
        </P>
        <UL>
          <LI><strong className="text-navy">Calendly Inc.:</strong> For scheduling consultations. Calendly's own Privacy Policy applies to data processed through their platform.</LI>
          <LI><strong className="text-navy">Google (Workspace):</strong> For email (Gmail), maps, and productivity tools. Google's Privacy Policy governs data processed through their services.</LI>
          <LI><strong className="text-navy">WhatsApp Business (Meta):</strong> For client communications where initiated by the client. Meta's Privacy Policy applies.</LI>
          <LI><strong className="text-navy">Payment processors:</strong> For invoicing and payment collection. Payment processors operate under their own PCI-DSS compliance obligations.</LI>
          <LI><strong className="text-navy">Cloud hosting / CDN providers:</strong> For website hosting and performance. Data is stored on secure, reputable infrastructure.</LI>
        </UL>

        <H3>5.3 Legal Disclosure</H3>
        <P>
          We may disclose your personal information if required to do so by law, court order, or governmental authority, including under the Information Technology Act, 2000, or in good faith belief that such disclosure is necessary to protect our rights, your safety, or the safety of others.
        </P>

        <H3>5.4 Business Transfers</H3>
        <P>
          In the event of a merger, acquisition, or sale of all or part of our assets, personal data held by us may be transferred to the successor entity, provided they agree to handle it in accordance with this Privacy Policy.
        </P>

        {/* 6 */}
        <H2>6. Data Retention</H2>
        <P>We retain personal data for as long as necessary for the purposes for which it was collected:</P>
        <UL>
          <LI><strong className="text-navy">Enquiry and contact data:</strong> Up to 12 months after the enquiry, unless it converts to an engagement</LI>
          <LI><strong className="text-navy">Client engagement data:</strong> 7 years from the end of the engagement, as required for financial record-keeping under Indian law</LI>
          <LI><strong className="text-navy">Communication records:</strong> Up to 3 years from the date of last communication</LI>
          <LI><strong className="text-navy">Website analytics data:</strong> Typically retained in aggregated or anonymized form; individual session data for up to 14 months</LI>
        </UL>
        <P>
          When data is no longer required, it is securely deleted or anonymized.
        </P>

        {/* 7 */}
        <H2>7. Your Rights</H2>
        <P>
          Under applicable Indian data protection laws, and to the extent the Digital Personal Data Protection Act, 2023 applies, you have the following rights:
        </P>
        <UL>
          <LI><strong className="text-navy">Right to access:</strong> You may request a copy of the personal data we hold about you</LI>
          <LI><strong className="text-navy">Right to correction:</strong> You may request correction of inaccurate or incomplete personal data</LI>
          <LI><strong className="text-navy">"Right to erasure:</strong> You may request deletion of your personal data, subject to our legal retention obligations</LI>
          <LI><strong className="text-navy">Right to withdraw consent:</strong> Where processing is based on consent, you may withdraw it at any time without affecting the lawfulness of processing prior to withdrawal</LI>
          <LI><strong className="text-navy">Right to nominate:</strong> Under the DPDP Act, you may nominate another individual to exercise your rights in the event of incapacity or death</LI>
          <LI><strong className="text-navy">Right to grievance redressal:</strong> You may raise a complaint with us and, if unresolved, with the Data Protection Board of India once constituted</LI>
        </UL>
        <P>
          To exercise any of these rights, please contact our Data Controller at <A href="mailto:info@bxim.in">info@bxim.in</A>. We will respond within 30 days of receiving a verifiable request.
        </P>

        {/* 8 */}
        <H2>8. Data Security</H2>
        <P>
          As a cybersecurity consultancy, we hold data security to the highest standard. We implement and maintain appropriate technical and organizational measures to protect personal data against accidental or unlawful destruction, loss, alteration, unauthorized disclosure, or access. These measures include:
        </P>
        <UL>
          <LI>Encryption of data in transit (TLS/HTTPS on all website connections)</LI>
          <LI>Access controls limiting personal data access to authorized personnel only</LI>
          <LI>Regular review of security practices and vendor security posture</LI>
          <LI>Secure handling of all engagement-related documentation under NDA</LI>
          <LI>No storage of payment card data on our systems</LI>
        </UL>
        <P>
          While we take all reasonable precautions, no method of transmission over the internet or method of electronic storage is 100% secure. We cannot guarantee absolute security of data transmitted to us electronically.
        </P>

        {/* 9 */}
        <H2>9. Cookies Policy</H2>

        <H3>9.1 What Are Cookies</H3>
        <P>
          Cookies are small text files placed on your device by websites you visit. They are widely used to make websites work efficiently and to provide analytical information.
        </P>

        <H3>9.2 Cookies We Use</H3>
        <UL>
          <LI><strong className="text-navy">Strictly necessary cookies:</strong> Essential for the website to function and cannot be disabled. These include session and security cookies.</LI>
          <LI><strong className="text-navy">Analytics cookies:</strong> Help us understand how visitors interact with our website (e.g., pages visited, time on site). Data is aggregated and anonymized where possible.</LI>
          <LI><strong className="text-navy">Third-party cookies:</strong> Calendly and Google Maps embeds may set cookies when you interact with those features.</LI>
        </UL>

        <H3>9.3 Managing Cookies</H3>
        <P>
          You may disable cookies through your browser settings. Disabling strictly necessary cookies may affect website functionality. Third-party cookies can be managed through the relevant third-party privacy settings.
        </P>

        {/* 10 */}
        <H2>10. Children's Privacy</H2>
        <P>
          Our website and services are intended for business professionals and organizations. We do not knowingly collect personal data from individuals under the age of 18. If we become aware that we have inadvertently collected data from a minor, we will promptly delete it. If you believe a minor's data has been provided to us, please contact us immediately at <A href="mailto:info@bxim.in">info@bxim.in</A>.
        </P>

        {/* 11 */}
        <H2>11. International Data Transfers</H2>
        <P>
          Our primary operations and data storage are located in India. Where third-party service providers (such as Calendly or Google Workspace) process data outside India, we ensure they maintain appropriate security standards and comply with applicable data protection laws. By using our website and services, you consent to such transfers where necessary for the delivery of the service.
        </P>

        {/* 12 */}
        <H2>12. Links to Third-Party Websites</H2>
        <P>
          Our website may contain links to third-party websites. This Privacy Policy does not apply to those external websites. We encourage you to review the privacy policies of any third-party sites you visit. BXIM is not responsible for the privacy practices or content of third-party websites.
        </P>

        {/* 13 */}
        <H2>13. Changes to This Policy</H2>
        <P>
          We may update this Privacy Policy from time to time to reflect changes in our practices, legal requirements, or operational changes. The updated policy will be posted on this page with a revised "Last Updated" date. For material changes, we will notify active clients by email. Continued use of our website or services after the effective date of changes constitutes your acceptance of the updated policy.
        </P>

        {/* 14 */}
        <H2>14. Grievance Officer</H2>
        <P>
          As required under the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, we have designated a Grievance Officer to address any concerns regarding this Privacy Policy or the handling of your personal data:
        </P>
        <div className={`${legalBox} p-6 mt-4 space-y-2 text-sm`}>
          <p><span className="text-muted-foreground">Name:</span> <strong className="text-navy">Grievance Officer — BXIM Consultancy</strong></p>
          <p><span className="text-muted-foreground">Organization:</span> <strong className="text-navy">BXIM Consultancy Private Limited</strong></p>
          <p><span className="text-muted-foreground">Address:</span> <span className="text-navy">JP Gupta, 74, Krishna Nagar, Anarkali Colony South, New Delhi, East Delhi, Delhi – 110051</span></p>
          <p><span className="text-muted-foreground">Email:</span> <A href="mailto:info@bxim.in">info@bxim.in</A></p>
          <p><span className="text-muted-foreground">Phone:</span> <A href="tel:+918588080901">+91 8588080901</A></p>
          <p><span className="text-muted-foreground">Response time:</span> <span className="text-navy">Within 30 days of receipt of complaint</span></p>
        </div>
      </LegalLayout>
    </PageShell>
  );
}
