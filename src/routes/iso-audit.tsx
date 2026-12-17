import { createFileRoute, Link } from "@tanstack/react-router";
import { FileSearch, ClipboardList, ShieldCheck, Award, ArrowRight, Check, Building2, HeartPulse, Landmark, Headphones } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Reveal, SectionHeader } from "@/components/Reveal";
import { MediaFrame, FloatingStat } from "@/components/MediaFrame";
import { StepLine } from "@/components/StepLine";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/iso-audit")({
  head: () =>
    pageHead({
      title: "ISO 27001 Audit Support & ISMS Readiness — BXIM Consultancy",
      description:
        "Get ISO 27001 certified with confidence: gap assessment, ISMS documentation, risk treatment, Statement of Applicability and a pre-audit review from an ISO/IEC 27001 certified firm.",
      path: "/iso-audit",
    }),
  component: ISO,
});

const PHASES = [
  { icon: FileSearch, title: "Gap assessment", text: "Your current posture measured against all 93 Annex A controls, with a priority matrix." },
  { icon: ClipboardList, title: "Documentation", text: "Policies, risk register, Statement of Applicability, SOPs and BCP written for your business." },
  { icon: ShieldCheck, title: "Implementation", text: "Hands-on help to put controls in place and build the evidence auditors ask for." },
  { icon: Award, title: "Pre-audit review", text: "A mock audit and evidence check before the certification body arrives." },
];

const DELIVERABLES = [
  "Information Security Management System (ISMS) documentation",
  "Risk assessment and risk treatment plan",
  "Statement of Applicability (SoA)",
  "Mandatory and recommended ISO 27001 policies",
  "Evidence packs and control implementation records",
  "Internal audit checklist and readiness report",
];

const WHO = [
  { icon: Building2, t: "SaaS & technology" },
  { icon: HeartPulse, t: "Healthcare & MedTech" },
  { icon: Landmark, t: "Fintech & BFSI" },
  { icon: Headphones, t: "BPO & IT services" },
];

function ISO() {
  return (
    <PageShell>
      <section className="bg-gradient-hero">
        <div className="container-site grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
          <Reveal>
            <p className="eyebrow mb-4">ISO 27001 audit support</p>
            <h1 className="text-4xl font-bold leading-[1.08] md:text-[3.25rem]">Pass your ISO 27001 audit the first time.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              We have been through certification ourselves. We guide your team from gap assessment to audit day, with documentation and
              evidence that stand up to scrutiny.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book-consultation" className="btn-action text-base">Book a readiness call <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/services" className="btn-outline text-base">All security services</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <MediaFrame src="/images/iso-audit.jpg" alt="Consultants reviewing ISO 27001 compliance documents" priority>
              <FloatingStat className="-bottom-6 left-4 md:-left-8" icon={<Award className="h-5 w-5" />} title="93 controls" text="Annex A, ISO/IEC 27001:2022" />
            </MediaFrame>
          </Reveal>
        </div>
      </section>

      <section className="container-site py-20">
        <SectionHeader eyebrow="How it works" title="Four phases from gap to certificate." />
        <div className="mt-12"><StepLine steps={PHASES} /></div>
      </section>

      <section className="bg-mist py-20">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Deliverables" title="Everything the auditor will ask to see." />
            <Reveal delay={0.06}>
              <ul className="mt-8 space-y-3">
                {DELIVERABLES.map((d) => (
                  <li key={d} className="flex gap-3 text-navy"><Check className="mt-0.5 h-5 w-5 shrink-0 text-success" /> {d}</li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div>
            <SectionHeader eyebrow="Who it's for" title="Companies selling to enterprises and regulated buyers." />
            <Reveal delay={0.08}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {WHO.map((w) => (
                  <li key={w.t} className="flex items-center gap-3 rounded-lg border border-border bg-white p-4 font-medium text-navy">
                    <w.icon className="h-5 w-5 text-brand-deep" /> {w.t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted-foreground">Typical result: larger contracts unlocked, faster security questionnaires, and a repeatable risk process.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-site py-20">
        <Reveal className="theme-dark glow-panel rounded-2xl p-10 text-center md:p-14">
          <h2 className="text-3xl font-bold md:text-4xl" style={{ color: "#fff" }}>Find out how far you are from certification.</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">A free 30-minute readiness call. You'll leave with a clear list of gaps and a realistic timeline.</p>
          <Link to="/book-consultation" className="btn-action mt-8 text-base">Book a readiness call <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </section>
    </PageShell>
  );
}
