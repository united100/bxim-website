import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FileCheck, Cloud, Code2, Server, Scale, Eye, FileText, AlertTriangle, Shield, ArrowRight, Check, Award, Lock,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Reveal, SectionHeader } from "@/components/Reveal";
import { MediaFrame, FloatingStat } from "@/components/MediaFrame";
import { pageHead, SITE_URL } from "@/lib/site";

const SERVICES = [
  { id: "iso-27001", icon: FileCheck, title: "ISO 27001 audit support", text: "Gap assessment, ISMS documentation, risk register, Statement of Applicability and pre-audit review.", to: "/iso-audit" },
  { id: "aws-cloud-security", icon: Cloud, title: "AWS cloud security review", text: "IAM, S3, VPC, KMS, logging and detection reviewed against CIS and the Well-Architected Security Pillar.", to: "/cloud-security" },
  { id: "web-application-security", icon: Code2, title: "Web application security (VAPT)", text: "Manual, OWASP-aligned testing of authentication, APIs and business logic, with developer-ready fixes." },
  { id: "infrastructure-review", icon: Server, title: "Infrastructure review", text: "Network, server, firewall and ACL hardening with a prioritised remediation checklist." },
  { id: "dpdp-compliance", icon: Scale, title: "DPDP Act compliance", text: "Personal-data inventory, consent and notice review, processor assessments and a breach-response playbook." },
  { id: "security-monitoring", icon: Eye, title: "Security monitoring", text: "Log coverage, SIEM rule review, alert tuning and incident playbooks for faster detection." },
  { id: "policy-documentation", icon: FileText, title: "Policies & evidence packs", text: "Information security policies, SOPs and audit evidence tailored to your standards." },
  { id: "risk-assessment", icon: AlertTriangle, title: "Risk assessment", text: "Asset-based risk assessment, threat modelling and a remediation priority matrix." },
  { id: "security-consultation", icon: Shield, title: "Security advisory", text: "Programme reviews, security roadmaps and executive briefings for leadership and boards." },
] as const;

export const Route = createFileRoute("/services")({
  head: () => {
    const h = pageHead({
      title: "Cybersecurity Services — ISO 27001, VAPT, AWS & DPDP | BXIM Consultancy",
      description:
        "ISO 27001 audit support, VAPT and web application security, AWS cloud security reviews and DPDP compliance from an OSCP-led, ISO/IEC 27001 certified team.",
      path: "/services",
    });
    return {
      ...h,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: SERVICES.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "Service", name: s.title, description: s.text, provider: { "@id": `${SITE_URL}/#organization` } },
            })),
          }),
        },
      ],
    };
  },
  component: Services,
});

function Services() {
  return (
    <PageShell>
      <section className="bg-gradient-hero">
        <div className="container-site grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
          <Reveal>
            <p className="eyebrow mb-4">Security services</p>
            <h1 className="text-4xl font-bold leading-[1.08] md:text-[3.25rem]">Find and fix risk before an auditor or attacker does.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Hands-on security testing, cloud reviews and compliance programmes, led by an OSCP-certified engineer and delivered under
              ISO/IEC 27001 controls.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book-consultation" className="btn-action text-base">Book a free consultation <ArrowRight className="h-4 w-4" /></Link>
              <a href="#all-services" className="btn-outline text-base">View all services</a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <MediaFrame src="/images/security-ops.jpg" alt="Security consultant reviewing monitoring dashboards" priority>
              <FloatingStat className="-bottom-6 left-4 md:-left-8" icon={<Award className="h-5 w-5" />} title="OSCP-led" text="Certified offensive security" />
              <FloatingStat className="-top-6 right-4 md:-right-6" icon={<Lock className="h-5 w-5" />} title="ISO/IEC 27001" text="Certified company" />
            </MediaFrame>
          </Reveal>
        </div>
      </section>

      <section id="all-services" className="container-site scroll-mt-24 py-20">
        <SectionHeader eyebrow="What we do" title="Nine services, one accountable team." intro="Pick a single engagement or combine them into a programme. Every engagement starts with a written scope." />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.05}>
              <article id={s.id} className="lift flex h-full scroll-mt-28 flex-col rounded-lg border border-border bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-brand/10 text-brand-deep"><s.icon className="h-5 w-5" /></span>
                <h2 className="mt-4 text-xl font-bold">{s.title}</h2>
                <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{s.text}</p>
                {"to" in s && s.to ? (
                  <Link to={s.to} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-deep">Learn more <ArrowRight className="h-4 w-4" /></Link>
                ) : (
                  <Link to="/book-consultation" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-deep">Discuss scope <ArrowRight className="h-4 w-4" /></Link>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <SectionHeader eyebrow="What you receive" title="Reports your engineers and your board can both use." />
          <Reveal delay={0.08}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {["Executive summary in plain language", "Findings ranked by business risk", "Step-by-step remediation guidance", "Evidence mapped to ISO 27001 / CIS", "Re-test after fixes are applied", "Walkthrough call with your team"].map((t) => (
                <li key={t} className="flex gap-3 rounded-lg border border-border bg-white p-4 text-navy">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-success" /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="container-site py-20">
        <Reveal className="theme-dark glow-panel rounded-2xl p-10 text-center md:p-14">
          <h2 className="text-3xl font-bold md:text-4xl" style={{ color: "#fff" }}>Not sure where to start?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">A free 30-minute call with our security lead to map your risks and the right first engagement.</p>
          <Link to="/book-consultation" className="btn-action mt-8 text-base">Book a consultation <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </section>
    </PageShell>
  );
}
