import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  FileCheck, Shield, Code2, Server, Cloud, Eye, Wrench,
  FileText, AlertTriangle, ArrowRight, CheckCircle2
} from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/services")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.bxim.in/services" }],
    meta: [
      { property: "og:url", content: "https://www.bxim.in/services" },
      { property: "og:image", content: "https://www.bxim.in/brand/og-default.png" },
      { title: "Cybersecurity Services — BXIM Consultancy" },
      { name: "description", content: "ISO audit support, web application security review, AWS cloud security, infrastructure review, monitoring, and compliance documentation services." },
      { property: "og:title", content: "Cybersecurity Services — BXIM" },
      { property: "og:description", content: "Full-spectrum security advisory and technical review services from an OSCP-led, ISO/IEC 27001 certified team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const services = [
  {
    icon: FileText,
    title: "DPDP Act Compliance",
    overview: "Readiness programmes for India's Digital Personal Data Protection Act.",
    deliverables: ["Personal data inventory", "Consent & notice review", "Vendor and processor assessment", "Breach response playbook"],
    benefits: ["Avoid regulatory penalties", "Customer trust", "Audit-ready evidence"],
    to: null,
  },
  {
    icon: FileCheck,
    title: "ISO Audit Readiness Support",
    overview: "End-to-end support to achieve ISO 27001 certification.",
    deliverables: ["Gap assessment report", "ISMS documentation pack", "Risk register & SOA", "Pre-audit mock review"],
    benefits: ["Customer & enterprise trust", "Win larger contracts", "Regulatory alignment"],
    to: "/iso-audit",
  },
  {
    icon: Cloud,
    title: "AWS Cloud Security Review",
    overview: "Architecture assessment and configuration hardening for AWS environments.",
    deliverables: ["IAM & privilege audit", "S3, VPC, KMS review", "CIS Benchmark gap report", "Remediation roadmap"],
    benefits: ["Reduce breach risk", "Meet compliance requirements", "Improve cloud posture"],
    to: "/cloud-security",
  },
  {
    icon: Shield,
    title: "Cybersecurity Consultation",
    overview: "Strategic advisory on security programs, risk management, and roadmaps.",
    deliverables: ["Security program review", "Risk management framework", "Security roadmap", "Executive briefing"],
    benefits: ["Strategic clarity", "Prioritized investments", "Board-ready reporting"],
    to: null,
  },
  {
    icon: Code2,
    id: "web-application-security",
    title: "Web Application Security Review",
    overview: "Manual and tool-assisted review aligned with OWASP Top 10.",
    deliverables: ["OWASP-aligned findings", "Authentication & API review", "Business logic testing", "Severity-rated report"],
    benefits: ["Protect user data", "Prevent application breaches", "Developer-friendly fixes"],
    to: null,
  },
  {
    icon: Server,
    id: "infrastructure-review",
    title: "Infrastructure Security Review",
    overview: "Network, server, and infrastructure hardening with prioritized remediation.",
    deliverables: ["Network topology review", "Server configuration audit", "Firewall & ACL assessment", "Hardening checklist"],
    benefits: ["Reduce attack surface", "Prevent lateral movement", "Operational confidence"],
    to: null,
  },
  {
    icon: Eye,
    title: "Security Monitoring Assistance",
    overview: "Setup and tuning of logging, alerting, and detection workflows.",
    deliverables: ["Log coverage assessment", "SIEM rule review", "Alert configuration", "Incident playbooks"],
    benefits: ["Faster threat detection", "Reduce MTTD/MTTR", "Continuous visibility"],
    to: null,
  },
  {
    icon: Wrench,
    title: "Technical Troubleshooting",
    overview: "Hands-on support for incidents, misconfigurations, and security failures.",
    deliverables: ["Incident investigation", "Misconfiguration fixes", "Security integration support", "Root cause report"],
    benefits: ["Fast resolution", "Prevent recurrence", "Expert guidance"],
    to: null,
  },
  {
    icon: FileText,
    title: "Policy & Compliance Documentation",
    overview: "Security policies, SOPs, and evidence packs tailored to audit standards.",
    deliverables: ["Information security policy", "Access control & backup SOPs", "Evidence pack for audits", "Custom policy drafts"],
    benefits: ["Audit confidence", "Internal governance", "Regulatory readiness"],
    to: null,
  },
  {
    icon: AlertTriangle,
    title: "Risk Assessment & Remediation",
    overview: "Identify, prioritize, and remediate security risks with clear guidance.",
    deliverables: ["Asset-based risk assessment", "Threat modeling", "Remediation priority matrix", "Progress tracking"],
    benefits: ["Informed decisions", "Business risk clarity", "Measurable improvements"],
    to: null,
  },
];

function Services() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        title="Cybersecurity services built for real businesses."
        subtitle="From ISO audit readiness to active cloud security review — practical, OSCP-led security expertise across the full stack."
      />

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              id={"id" in s ? (s as { id?: string }).id : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="scroll-mt-24 group glass rounded-2xl p-7 hover:border-accent/35 hover:shadow-glow transition-all duration-300 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-cyan-soft border border-accent/20 flex items-center justify-center mb-5 group-hover:border-accent/40 transition-colors">
                <s.icon className="w-5.5 h-5.5 text-accent" />
              </div>
              <h3 className="text-lg font-display font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{s.overview}</p>

              <div className="mt-auto space-y-4">
                {/* Deliverables */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Deliverables</p>
                  <ul className="space-y-1">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs text-foreground/80">
                        <CheckCircle2 className="w-3 h-3 text-accent mt-0.5 shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                {s.to && (
                  <Link
                    to={s.to}
                    className="inline-flex items-center gap-1.5 text-xs text-accent font-semibold hover:gap-2.5 transition-all"
                  >
                    Learn more <ArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass rounded-3xl p-10 md:p-14 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-hero opacity-50" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-silver-gradient mb-4">
              Need something specific?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-lg">
              Every business has unique security needs. Book a free consultation to discuss your scope.
            </p>
            <Link
              to="/book-consultation"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-cyan text-accent-foreground font-semibold rounded-xl hover:shadow-glow transition-all duration-300 text-sm"
            >
              Book a Security Consultation <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </section>
    </PageShell>
  );
}
