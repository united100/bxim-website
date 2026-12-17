import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Key, Database, Network, Lock, Eye, Shield, Server, Cpu, Search, Settings2, Layers, FileCheck, ArrowRight, Check, Cloud,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Reveal, SectionHeader } from "@/components/Reveal";
import { MediaFrame, FloatingStat } from "@/components/MediaFrame";
import { StepLine } from "@/components/StepLine";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/cloud-security")({
  head: () =>
    pageHead({
      title: "AWS Cloud Security Review — BXIM Consultancy",
      description:
        "AWS security review by an AWS Security Specialty certified engineer: IAM, S3, VPC, KMS, logging, GuardDuty and containers, benchmarked against CIS and Well-Architected.",
      path: "/cloud-security",
    }),
  component: CloudSecurity,
});

const AREAS = [
  { icon: Key, title: "IAM & access", text: "Roles, policies, privilege-escalation paths, MFA and cross-account access." },
  { icon: Database, title: "S3 & data", text: "Bucket policies, public access, encryption and data exposure." },
  { icon: Network, title: "VPC & network", text: "Security groups, NACLs, peering, flow logs and segmentation." },
  { icon: Lock, title: "KMS & encryption", text: "Key management, rotation and encryption-at-rest coverage." },
  { icon: Eye, title: "CloudTrail & logging", text: "Audit coverage, log integrity and alerting." },
  { icon: Shield, title: "GuardDuty & Security Hub", text: "Detection coverage, finding triage and response workflows." },
  { icon: Server, title: "EC2 & compute", text: "Instance hardening, IMDSv2, patching and isolation." },
  { icon: Cpu, title: "Containers (ECS/EKS)", text: "Image security, cluster RBAC and supply-chain risk." },
];

const PHASES = [
  { icon: Search, title: "Discovery", text: "Map accounts, regions, services and resources before testing." },
  { icon: Settings2, title: "Configuration review", text: "Automated and manual review of IAM, network, storage and logging." },
  { icon: Layers, title: "Architecture analysis", text: "Design checked against the Well-Architected Security Pillar." },
  { icon: FileCheck, title: "Report & re-test", text: "Prioritised fixes with CLI/console steps, verified after remediation." },
];

const SERVICES = ["IAM", "S3", "VPC", "EC2", "RDS", "Lambda", "CloudTrail", "GuardDuty", "Security Hub", "KMS", "EKS", "ECS", "Config", "WAF"];

function CloudSecurity() {
  return (
    <PageShell>
      <section className="bg-gradient-hero">
        <div className="container-site grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
          <Reveal>
            <p className="eyebrow mb-4">AWS cloud security</p>
            <h1 className="text-4xl font-bold leading-[1.08] md:text-[3.25rem]">Close the cloud gaps attackers look for first.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              A hands-on review of your AWS accounts by an AWS Security Specialty certified engineer, with a prioritised, practical fix list.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book-consultation" className="btn-action text-base">Book a cloud review call <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/services" className="btn-outline text-base">All security services</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <MediaFrame src="/images/cloud-security.jpg" alt="Illustration of secured cloud infrastructure" priority>
              <FloatingStat className="-bottom-6 left-4 md:-left-8" icon={<Cloud className="h-5 w-5" />} title="CIS + Well-Architected" text="Benchmarks we review against" />
            </MediaFrame>
          </Reveal>
        </div>
      </section>

      <section className="container-site py-20">
        <SectionHeader eyebrow="What we review" title="Eight areas, every account." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((a, i) => (
            <Reveal key={a.title} delay={(i % 4) * 0.05}>
              <article className="lift h-full rounded-lg border border-border bg-white p-5">
                <a.icon className="h-6 w-6 text-brand-deep" />
                <h2 className="mt-3 text-lg font-bold">{a.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="AWS services covered">
            {SERVICES.map((s) => (
              <li key={s} className="rounded-md border border-border bg-mist px-3 py-1.5 text-sm font-medium text-navy">{s}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="border-y border-border bg-white py-20">
        <div className="container-site">
          <SectionHeader eyebrow="How it works" title="From discovery to verified fixes." />
          <div className="mt-12"><StepLine steps={PHASES} /></div>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <SectionHeader eyebrow="Deliverables" title="A report your engineers can act on the same day." />
          <Reveal delay={0.06}>
            <ul className="space-y-3">
              {["Executive summary with a cloud posture score", "Findings with severity ratings", "Remediation steps for CLI and console", "Infrastructure-as-code review if applicable", "CIS AWS Benchmark gap mapping", "Re-assessment after fixes"].map((d) => (
                <li key={d} className="flex gap-3 text-navy"><Check className="mt-0.5 h-5 w-5 shrink-0 text-success" /> {d}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="container-site py-20">
        <Reveal className="theme-dark glow-panel rounded-2xl p-10 text-center md:p-14">
          <h2 className="text-3xl font-bold md:text-4xl" style={{ color: "#fff" }}>How exposed is your AWS account?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">Book a free 30-minute call to scope a review around your accounts and deadlines.</p>
          <Link to="/book-consultation" className="btn-action mt-8 text-base">Book a cloud review call <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </section>
    </PageShell>
  );
}
