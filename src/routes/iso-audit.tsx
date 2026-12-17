import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  CheckCircle2, FileCheck, ArrowRight, ClipboardList,
  ShieldCheck, FileSearch, Award, TrendingUp, Building2, Globe
} from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/iso-audit")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.bxim.in/iso-audit" }],
    meta: [
      { property: "og:url", content: "https://www.bxim.in/iso-audit" },
      { property: "og:image", content: "https://www.bxim.in/brand/og-default.png" },
      { title: "ISO 27001 Audit Support & Compliance — BXIM Consultancy" },
      { name: "description", content: "ISO 27001 audit consultant in India. Gap assessment, security policy guidance, risk review, documentation, and audit preparation for growing businesses." },
      { property: "og:title", content: "ISO 27001 Audit Support — BXIM Consultancy India" },
      { property: "og:description", content: "Practical ISO 27001 readiness and compliance support. Audit-ready in weeks, not months." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ISO,
});

const phases = [
  { icon: FileSearch, n: "01", title: "Gap Assessment", body: "We evaluate your current security posture against all 93 ISO 27001 controls and identify gaps with a clear priority matrix." },
  { icon: ClipboardList, n: "02", title: "Documentation", body: "Build information security policies, risk registers, statement of applicability, SOPs, and BCP tailored to your business." },
  { icon: ShieldCheck, n: "03", title: "Implementation Support", body: "Hands-on guidance to implement controls, build evidence, and prepare your team for auditor scrutiny." },
  { icon: Award, n: "04", title: "Pre-Audit Review", body: "Mock audit walkthrough, evidence verification, and final readiness review before the official certification audit." },
];

const benefits = [
  "Customer & enterprise trust and confidence",
  "Win larger B2B contracts and enterprise RFPs",
  "Structured, repeatable risk management",
  "Regulatory and contractual alignment",
  "Stronger internal governance processes",
  "Competitive differentiator in your market",
];

const deliverables = [
  "Information Security Management System (ISMS) documentation",
  "Risk assessment and risk treatment plan",
  "Statement of Applicability (SoA)",
  "All mandatory and recommended ISO 27001 policies",
  "Evidence packs and control implementation records",
  "Internal audit checklist and pre-audit readiness report",
];

const industries = [
  { icon: Building2, name: "SaaS & Tech Companies" },
  { icon: Globe, name: "Healthcare & MedTech" },
  { icon: TrendingUp, name: "Fintech & BFSI" },
  { icon: FileCheck, name: "BPO & IT Services" },
];

function ISO() {
  return (
    <PageShell>
      <PageHero
        eyebrow="ISO 27001"
        title="ISO Audit Support & Compliance Readiness."
        subtitle="End-to-end ISO 27001 readiness — gap assessment, ISMS documentation, control implementation, and full audit preparation for growing businesses in India and beyond."
      />

      {/* Why ISO + Hero CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">Why ISO 27001</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-display font-bold text-silver-gradient">
              The international standard for information security.
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              ISO 27001 certification demonstrates that your business takes information
              security seriously — backed by a structured ISMS and independently audited
              controls. It's not just a certificate. It's how enterprise buyers and partners
              verify your security posture.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              For SaaS companies, IT service firms, and digital businesses in India,
              ISO 27001 is increasingly a prerequisite for enterprise contracts, not a
              nice-to-have.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {benefits.map((b) => (
                <div key={b} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                  <span className="text-sm text-foreground/90">{b}</span>
                </div>
              ))}
            </div>

            {/* Industries */}
            <div className="mt-8">
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-3">Who We've Helped</p>
              <div className="flex flex-wrap gap-3">
                {industries.map(({ icon: Icon, name }) => (
                  <div key={name} className="flex items-center gap-2 px-3 py-2 glass rounded-lg text-xs font-medium">
                    <Icon className="w-3.5 h-3.5 text-accent" />
                    {name}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-10 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-hero opacity-40" />
            <div className="relative">
              <FileCheck className="w-10 h-10 text-accent mb-5" />
              <h3 className="text-2xl font-display font-bold mb-3">Audit-ready in weeks, not months.</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We've helped startups and growing businesses navigate ISO 27001 with clear
                timelines, minimal disruption, and documentation that actually gets you certified.
              </p>

              <div className="space-y-3 mb-8">
                {deliverables.map((d) => (
                  <div key={d} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground/90">{d}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/book-consultation"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-cyan text-accent-foreground font-semibold rounded-xl hover:shadow-glow transition-all text-sm"
              >
                Start Your ISO 27001 Journey <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-border/40">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">Our Process</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-display font-bold text-silver-gradient">A clear path to certification.</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            We follow a structured, four-phase approach that takes you from gap assessment to
            audit-ready in the shortest possible timeline.
          </p>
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
              <p.icon className="w-7 h-7 text-accent mb-3" />
              <h3 className="font-display text-lg font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-12 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-10 md:p-14 text-center relative overflow-hidden border border-accent/20"
        >
          <div className="absolute inset-0 bg-gradient-hero opacity-50" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-silver-gradient mb-4">
              Ready to pursue ISO 27001?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-lg">
              Book a free gap assessment call. We'll tell you exactly where you stand,
              what's needed, and how long it will realistically take.
            </p>
            <Link
              to="/book-consultation"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-cyan text-accent-foreground font-semibold rounded-xl hover:shadow-glow transition-all text-sm"
            >
              Book ISO 27001 Readiness Call <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </section>
    </PageShell>
  );
}
