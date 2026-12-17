import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Cloud, Shield, Lock, Server, Eye, Key, Database, Network,
  CheckCircle2, ArrowRight, AlertTriangle, ShieldCheck, Cpu
} from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/cloud-security")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.bxim.in/cloud-security" }],
    meta: [
      { property: "og:url", content: "https://www.bxim.in/cloud-security" },
      { property: "og:image", content: "https://www.bxim.in/brand/og-default.png" },
      { title: "AWS Cloud Security Review — BXIM Consultancy" },
      { name: "description", content: "AWS cloud security assessment: IAM hardening, S3 review, VPC security, and Well-Architected posture review by OSCP-certified experts." },
      { property: "og:title", content: "AWS Cloud Security Review — BXIM" },
      { property: "og:description", content: "Cloud configuration review, IAM hardening, and architecture assessment aligned with AWS best practices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CloudSecurity,
});

const reviewAreas = [
  { icon: Key, title: "IAM & Access Control", body: "Audit IAM roles, policies, privilege escalation paths, MFA enforcement, and cross-account access risks." },
  { icon: Database, title: "S3 & Data Security", body: "Review bucket policies, public access settings, encryption configuration, and data exposure risks." },
  { icon: Network, title: "VPC & Network Security", body: "Assess security groups, NACLs, VPC peering, flow logs, and network segmentation architecture." },
  { icon: Lock, title: "KMS & Encryption", body: "Review key management practices, CMKs, rotation policies, and data-at-rest encryption coverage." },
  { icon: Eye, title: "CloudTrail & Logging", body: "Verify audit logging coverage, log integrity, alerting setup, and detective controls across services." },
  { icon: Shield, title: "GuardDuty & Security Hub", body: "Assess threat detection coverage, finding severity, and integration with incident response workflows." },
  { icon: Server, title: "EC2 & Compute Security", body: "Review instance configurations, IMDSv2 enforcement, patching posture, and workload isolation." },
  { icon: Cpu, title: "Container & ECS/EKS", body: "Container image security, cluster RBAC, runtime policies, and supply chain risk assessment." },
];

const awsServices = [
  "IAM", "S3", "VPC", "EC2", "RDS", "Lambda", "CloudTrail",
  "GuardDuty", "Security Hub", "KMS", "EKS", "ECS", "Config", "WAF"
];

const deliverables = [
  "Executive summary with overall cloud posture score",
  "Detailed findings with CVSS-aligned severity ratings",
  "AWS-specific remediation guidance with CLI/console steps",
  "Infrastructure-as-code (IaC) security review if applicable",
  "Compliance gap mapping (CIS AWS Benchmark, AWS WAF)",
  "Prioritized remediation roadmap by business impact",
  "Re-assessment support after remediation",
];

const phases = [
  { n: "01", title: "Account Discovery", body: "Map all AWS accounts, services in use, regions, and resource inventory before assessment begins." },
  { n: "02", title: "Configuration Review", body: "Automated and manual review of IAM, networking, storage, logging, and detective controls." },
  { n: "03", title: "Architecture Analysis", body: "Evaluate the architectural decisions against AWS Well-Architected Security Pillar best practices." },
  { n: "04", title: "Risk Report & Remediation", body: "Detailed findings report with practical remediation steps, verified after fixes are applied." },
];

function CloudSecurity() {
  return (
    <PageShell>
      <PageHero
        eyebrow="AWS Cloud Security"
        title="Cloud Security Review & Assessment."
        subtitle="Comprehensive AWS security assessment — IAM hardening, network review, encryption audit, and Well-Architected posture analysis by OSCP-certified experts."
      />

      {/* Services covered */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">What We Review</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-display font-bold text-silver-gradient mt-4">
              Every layer of your AWS environment.
            </h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
              Cloud misconfigurations are responsible for the majority of cloud data breaches.
              Our review goes beyond automated scanning — we manually assess your architecture,
              configurations, and access paths to find what automated tools miss.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Aligned with the AWS Well-Architected Security Pillar, CIS AWS Benchmark,
              and mapped to real-world attack patterns from our offensive security expertise.
            </p>

            {/* AWS service tags */}
            <div className="mt-8">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3 font-semibold">Services Reviewed</p>
              <div className="flex flex-wrap gap-2">
                {awsServices.map((s) => (
                  <span key={s} className="text-xs font-mono font-medium px-3 py-1 rounded-lg bg-secondary/60 text-foreground/80 border border-border/60">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <Link to="/book-consultation" className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-cyan text-accent-foreground font-semibold rounded-xl hover:shadow-glow transition-all text-sm">
                Request Cloud Security Review <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {reviewAreas.map((area, i) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="glass rounded-2xl p-5 hover:border-accent/30 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center mb-3">
                  <area.icon className="w-4.5 h-4.5 text-accent" />
                </div>
                <h3 className="font-display font-semibold text-sm mb-1.5">{area.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{area.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-border/40">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">Our Process</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-display font-bold text-silver-gradient">A clear path to cloud security.</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {phases.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-7 relative"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center mb-5">
                <span className="text-sm font-display font-bold text-accent">{p.n}</span>
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Deliverables */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-border/40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="glass rounded-3xl p-10 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-hero opacity-40" />
            <div className="relative">
              <ShieldCheck className="w-10 h-10 text-accent mb-5" />
              <h3 className="text-2xl font-display font-bold mb-2">What you receive</h3>
              <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                Every cloud security engagement includes a comprehensive deliverable package.
              </p>
              <ul className="space-y-3">
                {deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground/90">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">Why It Matters</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-display font-bold text-silver-gradient mt-4">
              Cloud misconfigs are the #1 breach vector.
            </h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
              A single misconfigured S3 bucket, over-privileged IAM role, or exposed
              metadata endpoint can expose your entire cloud environment. Most breaches
              aren't sophisticated attacks — they're exploited misconfigurations.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { stat: "68%", label: "of cloud breaches involve misconfiguration" },
                { stat: "IAM", label: "is the #1 most common misconfiguration" },
                { stat: "S3", label: "public buckets expose millions of records" },
                { stat: "Days", label: "average time to detect a cloud breach" },
              ].map((s) => (
                <div key={s.label} className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl font-display font-bold text-silver-gradient">{s.stat}</div>
                  <div className="text-xs text-muted-foreground mt-1 leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link to="/book-consultation" className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-cyan text-accent-foreground font-semibold rounded-xl hover:shadow-glow transition-all text-sm">
                Book Cloud Security Review <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageShell>
  );
}
