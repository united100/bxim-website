import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Award, Shield, Lock, CheckCircle2, ArrowRight, Building2 } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About BXIM Consultancy — OSCP-Led Cybersecurity Advisory" },
      { name: "description", content: "BXIM Consultancy Private Limited is an OSCP-led cybersecurity advisory firm helping startups and businesses build secure digital infrastructure." },
      { property: "og:title", content: "About BXIM Consultancy" },
      { property: "og:description", content: "OSCP-certified cybersecurity advisory for modern businesses. ISO 27001, AWS cloud security, and web application review." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  { icon: Target, title: "Our Mission", body: "Make enterprise-grade cybersecurity practical and accessible for growing businesses — without the big-firm overhead or generic reports." },
  { icon: Eye, title: "Our Vision", body: "A digital ecosystem where every business operates with confidence, clear security posture, and trust from their customers and partners." },
  { icon: Heart, title: "Our Values", body: "Practical advice, transparent communication, authorization-only operations, and measurable security improvements that move the needle." },
];

const trustPoints = [
  "OSCP-certified offensive security leadership on every engagement",
  "Deep AWS cloud security expertise aligned to Well-Architected best practices",
  "ISO 27001 audit documentation and readiness support for growing businesses",
  "Authorization-only security operations — we only assess what you've authorized",
  "Practical, business-aligned remediation — not just a list of CVEs",
  "Founder-led engagements — no junior handoff after the sales call",
];

function About() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About Us"
        title="Practical security expertise for modern businesses."
        subtitle="BXIM Consultancy Private Limited is an OSCP-led cybersecurity firm focused on real-world security review, ISO audit support, and cloud security guidance."
      />

      {/* Who We Are */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-start">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">Who We Are</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-display font-bold text-silver-gradient">
            Enterprise-grade security, founder-led delivery.
          </h2>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
            BXIM Consultancy Private Limited is a New Delhi-based cybersecurity firm
            providing professional ISO audit support, cloud security review, and advisory
            services to startups, SaaS companies, healthcare platforms, and growing digital organizations.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Led by an OSCP-certified security professional with deep AWS cloud security
            knowledge, we focus on practical, business-aligned outcomes. Not check-the-box
            reports. Not generic templates. Real security work, delivered with transparency.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            We operate exclusively on an authorization-only basis — every security
            assessment, review, and consultation is scoped, agreed, and documented before
            any work begins.
          </p>

          <div className="mt-10">
            <Link to="/book-consultation" className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-cyan text-accent-foreground font-semibold rounded-xl hover:shadow-glow transition-all text-sm">
              Work With Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        <div className="grid gap-4">
          {values.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <b.icon className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{b.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Businesses Trust BXIM */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-border/40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">Why Trust BXIM</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-display font-bold text-silver-gradient">
              Why businesses trust BXIM.
            </h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
              Trust is earned through consistency, expertise, and transparency. Here's
              what differentiates BXIM from generic security consulting firms.
            </p>
            <ul className="mt-8 space-y-3">
              {trustPoints.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  <span className="text-foreground/90 text-sm leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: Award, title: "OSCP Certified", desc: "Offensive Security Certified Professional — the gold standard for practical security skills." },
              { icon: Shield, title: "AWS Security", desc: "Cloud-native security assessment aligned to AWS Well-Architected Security Pillar." },
              { icon: Lock, title: "ISO 27001", desc: "Full audit readiness support from gap analysis to certification preparation." },
              { icon: Building2, title: "Enterprise Mindset", desc: "We apply enterprise security thinking to organizations of every size." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass rounded-2xl p-6 hover:border-accent/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div className="font-display font-semibold text-sm mb-1.5">{title}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Company Details */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-border/40">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-10 md:p-14 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-hero opacity-30" />
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-silver-gradient mb-8">Company Details</h2>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-4 text-sm">
              {[
                { k: "Legal Name", v: "BXIM Consultancy Private Limited" },
                { k: "CIN", v: "U72900DL2023PTC409614" },
                { k: "GSTIN", v: "07AALCB3545M1ZB" },
                { k: "Phone", v: "+91 8588080901" },
                { k: "Email", v: "info@bxim.in" },
                { k: "Headquarters", v: "New Delhi, India" },
              ].map(({ k, v }) => (
                <div key={k} className="flex justify-between border-b border-border/40 pb-3">
                  <span className="text-muted-foreground">{k}</span>
                  <span className="font-medium text-right">{v}</span>
                </div>
              ))}
              <div className="md:col-span-2 flex justify-between border-b border-border/40 pb-3">
                <span className="text-muted-foreground">Registered Address</span>
                <span className="font-medium text-right">JP Gupta, 74, Krishna Nagar, Anarkali Colony South,<br />New Delhi, East Delhi, Delhi – 110051</span>
              </div>
            </div>
            <div className="mt-10 text-center">
              <Link to="/book-consultation" className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-cyan text-accent-foreground font-semibold rounded-xl hover:shadow-glow transition-all text-sm">
                Book a Consultation <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </PageShell>
  );
}
