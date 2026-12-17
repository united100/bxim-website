import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Award } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { Reveal, SectionHeader } from "@/components/Reveal";
import { COMPANY, OFFICES, pageHead } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About BXIM Consultancy — Founder-Led Support & Security",
      description:
        "BXIM Consultancy is an ISO/IEC 27001 certified firm providing 24/7 customer support and cybersecurity services, founded by OSCP-certified engineer Manas Gupta, with offices in India and the US.",
      path: "/about",
    }),
  component: About,
});

const principles = [
  { t: "Written scope, always", d: "Security work happens only on systems you approve in writing; support agents access only what their role needs." },
  { t: "Senior oversight", d: "A senior lead reviews every security report and every support escalation." },
  { t: "Measurable results", d: "Findings ranked by business risk; support judged on response time, resolution and CSAT." },
  { t: "Plain communication", d: "Clear reports and weekly reviews, without jargon or padding." },
];

function About() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About BXIM"
        title="One firm for the people who talk to your customers and the systems that protect them."
        subtitle="BXIM Consultancy provides 24/7 customer support for e-commerce brands and cybersecurity services for growing companies, both run under ISO/IEC 27001 certified controls."
      />

      {/* Founder */}
      <section className="container-site grid items-center gap-12 py-20 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-xl bg-mist">
            <div className="absolute inset-0 dot-bg" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="flex h-28 w-28 items-center justify-center rounded-full bg-navy text-4xl font-bold text-brand" style={{ fontFamily: "var(--font-display)" }}>MG</span>
              <p className="mt-5 text-xl font-bold text-navy" style={{ fontFamily: "var(--font-display)" }}>{COMPANY.founder}</p>
              <p className="text-sm text-muted-foreground">{COMPANY.founderTitle}</p>
            </div>
          </div>
        </Reveal>
        <div className="lg:col-span-3">
          <SectionHeader
            eyebrow="Leadership"
            title={`Led by ${COMPANY.founder}, ${COMPANY.founderTitle}.`}
            intro="Manas is a senior security engineer holding the OSCP and AWS Certified Security – Specialty credentials. He founded BXIM to give growing businesses the security discipline of an enterprise — and to run customer support with the same care for data."
          />
          <Reveal delay={0.08}>
            <ul className="mt-6 flex flex-wrap gap-2">
              {[...COMPANY.founderCredentials, ...COMPANY.credentials].map((c) => (
                <li key={c} className="inline-flex items-center gap-1.5 rounded-md border border-border bg-white px-3 py-1.5 text-sm font-medium text-navy">
                  <Award className="h-4 w-4 text-brand-deep" /> {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-mist py-20">
        <div className="container-site">
          <SectionHeader eyebrow="How we work" title="Four principles behind every engagement." />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal key={p.t} delay={(i % 2) * 0.06}>
                <div className="flex h-full gap-4 rounded-lg border border-border bg-white p-6">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-success" />
                  <div>
                    <h3 className="text-lg font-bold">{p.t}</h3>
                    <p className="mt-1 leading-relaxed text-muted-foreground">{p.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Company details */}
      <section className="container-site py-20">
        <SectionHeader eyebrow="Company details" title="Registered in India, operating in India and the United States." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {OFFICES.map((o, i) => (
            <Reveal key={o.key} delay={i * 0.06}>
              <address className="h-full rounded-lg border border-border bg-white p-6 not-italic">
                <span className="eyebrow">{o.label}</span>
                <span className="mt-3 block font-semibold text-navy">{o.key === "us" ? COMPANY.usLegalName : COMPANY.legalName}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                  {o.lines.map((l) => <span key={l} className="block">{l}</span>)}
                </span>
              </address>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <dl className="mt-8 grid gap-x-10 gap-y-3 rounded-lg border border-border bg-mist p-6 text-sm sm:grid-cols-2">
            {[
              ["Legal name", COMPANY.legalName],
              ["CIN", COMPANY.cin],
              ["GSTIN", COMPANY.gstin],
              ["US entity", COMPANY.usLegalName],
              ["Sales", COMPANY.salesEmail],
              ["General", COMPANY.email],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-border pb-2">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="text-right font-medium text-navy">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/pilot" className="btn-action">Start free support pilot <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/book-consultation" className="btn-outline">Book a security consultation</Link>
        </div>
      </section>
    </PageShell>
  );
}
