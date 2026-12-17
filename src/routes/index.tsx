import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Shield, Cloud, Lock, FileCheck, Server, Eye, ArrowRight,
  CheckCircle2, Award, TrendingUp, Activity, Cpu, Globe,
  ShieldCheck, AlertTriangle, Zap, ChevronRight, Building2,
  HeartPulse, ShoppingCart, Landmark, Layers
} from "lucide-react";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BXIM Consultancy — Cybersecurity, ISO Audit & Cloud Security" },
      { name: "description", content: "Enterprise cybersecurity consultancy — ISO 27001 audit support, AWS cloud security, web application security review, and infrastructure advisory." },
      { property: "og:title", content: "BXIM Consultancy — Enterprise Cybersecurity & ISO Audit" },
      { property: "og:description", content: "OSCP-led security advisory: ISO 27001, AWS cloud security, web application reviews, and compliance for growing businesses." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

/* ─── animated counter hook ─── */
function useCounter(target: number, duration = 1.4, delay = 0) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => {
      const start = Date.now();
      const step = () => {
        const progress = Math.min((Date.now() - start) / (duration * 1000), 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setVal(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay * 1000);
    return () => clearTimeout(timer);
  }, [target, duration, delay]);
  return val;
}

/* ─── animated progress bar ─── */
function ProgressBar({ value, delay = 0, color = "bg-gradient-cyan" }: { value: number; delay?: number; color?: string }) {
  return (
    <div className="h-1.5 bg-secondary/60 rounded-full overflow-hidden">
      <motion.div
        className={`h-full rounded-full ${color}`}
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ delay, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

/* ─── Security Dashboard (hero right side) ─── */
function SecurityDashboard() {
  const riskScore = useCounter(76, 1.6, 0.6);
  const cloudScore = useCounter(94, 1.6, 0.8);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), 400); return () => clearTimeout(t); }, []);

  const complianceItems = [
    { label: "ISO 27001", status: "Active", color: "text-primary" },
    { label: "AWS CIS Benchmark", status: "Compliant", color: "text-primary" },
    { label: "OWASP Top 10", status: "Reviewed", color: "text-accent" },
    { label: "GDPR Aligned", status: "In Progress", color: "text-muted-foreground" },
  ];

  const infraNodes = [
    { label: "Web Servers", value: "3 / 3", ok: true },
    { label: "Cloud Services", value: "8 / 8", ok: true },
    { label: "API Endpoints", value: "12 / 12", ok: true },
    { label: "Network Perimeter", value: "Secure", ok: true },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 60, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative hidden lg:block w-[460px] shrink-0"
    >
      {/* Glow backdrop */}
      <div className="absolute -inset-8 bg-gradient-to-br from-accent/10 via-transparent to-transparent rounded-3xl blur-2xl pointer-events-none" />

      {/* Main dashboard card */}
      <div className="relative glass-strong rounded-2xl border border-accent/20 overflow-hidden animate-glow-pulse">
        {/* Scan line effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
            animate={{ y: ["-10%", "110%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
          />
        </div>

        {/* Header bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/50 bg-secondary/20">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full status-online animate-blink" />
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">Live Security Overview</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-muted-foreground font-mono">BXIM-SOC</span>
            <span className="text-xs font-mono text-accent/70">{new Date().toLocaleDateString("en-IN")}</span>
          </div>
        </div>

        <div className="p-5 space-y-4">
          {/* Risk Score + Cloud Posture */}
          <div className="grid grid-cols-2 gap-3">
            <div className="glass rounded-xl p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">Risk Score</span>
                <Activity className="w-3.5 h-3.5 text-accent/60" />
              </div>
              <div className="text-3xl font-display font-bold text-silver-gradient tabular-nums">
                {mounted ? riskScore : 0}
              </div>
              <div className="text-xs text-muted-foreground mb-2">/ 100 &nbsp;·&nbsp; Medium</div>
              <ProgressBar value={mounted ? 76 : 0} delay={0.7} />
            </div>
            <div className="glass rounded-xl p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">Cloud Posture</span>
                <Cloud className="w-3.5 h-3.5 text-accent/60" />
              </div>
              <div className="text-3xl font-display font-bold text-cyan-gradient tabular-nums">
                {mounted ? cloudScore : 0}%
              </div>
              <div className="text-xs text-primary mb-2">Secure Standing</div>
              <ProgressBar value={mounted ? 94 : 0} delay={0.9} />
            </div>
          </div>

          {/* Compliance */}
          <div className="glass rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-4 h-4 text-accent" />
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Compliance Status</span>
            </div>
            <div className="space-y-2">
              {complianceItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.0 + i * 0.12 }}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span className="text-xs text-foreground/90">{item.label}</span>
                  </div>
                  <span className={`text-xs font-medium ${item.color}`}>{item.status}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Findings row */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Critical", value: "0", color: "text-primary", bg: "bg-primary/10" },
              { label: "Medium", value: "3", color: "text-muted-foreground", bg: "bg-secondary" },
              { label: "Low", value: "14", color: "text-accent", bg: "bg-accent/10" },
            ].map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 + i * 0.1 }}
                className={`${f.bg} rounded-xl p-3 text-center`}
              >
                <div className={`text-2xl font-display font-bold ${f.color} tabular-nums`}>{f.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{f.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Infrastructure nodes */}
          <div className="glass rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Cpu className="w-4 h-4 text-accent" />
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Infrastructure Status</span>
              <span className="ml-auto text-xs font-medium text-primary">All Secure</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {infraNodes.map((n, i) => (
                <motion.div
                  key={n.label}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.8 + i * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full status-online shrink-0" />
                  <span className="text-xs text-foreground/70 truncate">{n.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <motion.div
        className="absolute -top-4 -right-4 glass rounded-xl px-3 py-2 flex items-center gap-2 border border-primary/30"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
      >
        <span className="w-2 h-2 rounded-full status-online animate-blink" />
        <span className="text-xs font-semibold text-primary">0 Threats Active</span>
      </motion.div>

      <motion.div
        className="absolute -bottom-4 -left-4 glass rounded-xl px-3 py-2 flex items-center gap-2 border border-accent/30"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.0 }}
      >
        <Award className="w-3.5 h-3.5 text-accent" />
        <span className="text-xs font-semibold text-accent">OSCP Certified</span>
      </motion.div>
    </motion.div>
  );
}

/* ─── Services ─── */
const services = [
  { icon: FileCheck, title: "ISO Audit Support", desc: "End-to-end ISO 27001 readiness — gap assessment, control mapping, documentation, and pre-audit preparation.", to: "/iso-audit" },
  { icon: Cloud, title: "AWS Cloud Security", desc: "IAM hardening, S3 review, VPC security, and Well-Architected cloud posture assessment.", to: "/cloud-security" },
  { icon: Shield, title: "Web App Security", desc: "OWASP-aligned manual review — authentication, API security, and business logic testing.", to: "/services" },
  { icon: Server, title: "Infrastructure Review", desc: "Network, server, and infra hardening with prioritized risk findings and remediation roadmap.", to: "/services" },
  { icon: Eye, title: "Security Consultation", desc: "Strategic advisory on security programs, risk management, and organizational roadmaps.", to: "/services" },
  { icon: Lock, title: "Compliance Documentation", desc: "Security policies, SOPs, risk registers, and evidence packs aligned to audit standards.", to: "/services" },
  { icon: Activity, title: "Security Monitoring", desc: "Setup and tuning of logging, alerting, and detection workflows for continuous visibility.", to: "/services" },
  { icon: AlertTriangle, title: "Risk Assessment", desc: "Identify, prioritize, and remediate security risks with actionable, business-aligned guidance.", to: "/services" },
];

/* ─── Process steps ─── */
const process = [
  { n: "01", title: "Discovery & Scoping", body: "We understand your business, infrastructure, and specific security objectives through a focused discovery session." },
  { n: "02", title: "Assessment & Analysis", body: "Hands-on technical review of your environment, cloud posture, applications, and compliance status." },
  { n: "03", title: "Risk Findings Report", body: "A clear, prioritized report with exploitable findings, business impact, and practical remediation steps." },
  { n: "04", title: "Remediation Support", body: "We stay engaged through remediation — guiding your team to resolution and verifying fixes are effective." },
];

/* ─── Industries ─── */
const industries = [
  { icon: Layers, title: "SaaS & Tech", desc: "Application security and cloud-native review for product companies." },
  { icon: HeartPulse, title: "Healthcare", desc: "HIPAA-aligned security review and data protection guidance." },
  { icon: Landmark, title: "Fintech & BFSI", desc: "Regulatory compliance, API security, and financial data protection." },
  { icon: Building2, title: "Enterprise", desc: "Organization-wide security programs, ISO audit, and governance." },
  { icon: ShoppingCart, title: "E-Commerce", desc: "PCI-DSS aligned review, payment security, and customer data protection." },
  { icon: Globe, title: "Digital Agencies", desc: "Client infrastructure review and web application security advisory." },
];

/* ─── Stats ─── */
const stats = [
  { value: "OSCP", sup: "", label: "Certified Security Lead" },
  { value: "ISO", sup: "27001", label: "Audit Ready Support" },
  { value: "AWS", sup: "", label: "Cloud Security Expert" },
  { value: "100%", sup: "", label: "Authorization-Only Ops" },
];

/* ─── Blog placeholders ─── */
const posts = [
  { tag: "ISO 27001", title: "How to Pass Your ISO 27001 Audit the First Time", date: "May 2025", read: "6 min" },
  { tag: "AWS Security", title: "Top 10 AWS Misconfigurations That Lead to Breaches", date: "Apr 2025", read: "8 min" },
  { tag: "Web Security", title: "OWASP Top 10: What Matters Most for SaaS Founders", date: "Mar 2025", read: "5 min" },
];

/* ─── Home Component ─── */
function Home() {
  return (
    <PageShell>
      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden min-h-[calc(100vh-5rem)] flex items-center bg-background">
        {/* Layered backgrounds */}
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

        <div className="relative w-full max-w-7xl mx-auto px-6 py-24 md:py-32 flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
          {/* LEFT */}
          <motion.div
            className="flex-1 min-w-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent border border-accent/30 rounded-full mb-8 bg-accent/5"
            >
              <span className="w-1.5 h-1.5 rounded-full status-online animate-blink" />
              Enterprise Cybersecurity Consultancy
            </motion.div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-[4.5rem] font-display font-bold leading-[1.08] tracking-normal">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="block text-foreground"
              >
                Cybersecurity
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="block text-foreground"
              >
                Consulting &amp;
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="block"
              >
                 <span className="text-accent">ISO Audit</span>{" "}
                <span className="text-foreground">Support</span>
              </motion.span>
            </h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mt-7 text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              BXIM Consultancy helps organizations strengthen infrastructure security,
              improve cloud security posture, and support compliance readiness through
              professional cybersecurity consulting.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                to="/book-consultation"
                 className="group inline-flex items-center gap-2.5 px-7 py-4 bg-primary text-primary-foreground font-semibold rounded-xl shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-0.5 text-sm"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2.5 px-7 py-4 border border-border bg-card/30 text-foreground font-semibold rounded-xl hover:bg-card/60 hover:border-accent/30 transition-all duration-300 text-sm"
              >
                Explore Services
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-12 flex flex-wrap items-center gap-6"
            >
              {["OSCP Certified", "ISO 27001 Partner", "AWS Security"].map((t) => (
                <div key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-sm text-muted-foreground">{t}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — Dashboard */}
          <SecurityDashboard />
        </div>
      </section>

      {/* ═══ STATS TICKER ═══ */}
       <section className="border-y border-border bg-secondary/60">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-display font-bold text-silver-gradient">
                {s.value}<sup className="text-lg">{s.sup}</sup>
              </div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ WHY BXIM ═══ */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">Why BXIM</span>
            <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold text-silver-gradient leading-tight">
              Founder-led security expertise you can trust.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              BXIM is led by an OSCP-certified security professional with deep AWS cloud
              security expertise. We deliver practical, business-aligned results — not
              generic check-the-box reports that collect dust.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Every engagement is hands-on, scoped to your business, and delivered with
              full transparency. We operate on an authorization-only basis, meaning we
              only assess what you've explicitly agreed to.
            </p>
            <div className="mt-8 space-y-3">
              {[
                "OSCP-certified offensive security leadership",
                "Deep AWS cloud & infrastructure security knowledge",
                "Audit-ready ISO 27001 documentation & support",
                "Practical, prioritized remediation guidance",
                "Transparent, scope-based consulting model",
              ].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  <span className="text-foreground/90">{p}</span>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Link to="/about" className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all text-sm">
                Learn about BXIM <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: Award, title: "OSCP Certified", desc: "Offensive security expertise at the core of every engagement." },
              { icon: Cloud, title: "AWS Specialist", desc: "Cloud-native security review aligned to AWS Well-Architected." },
              { icon: FileCheck, title: "ISO 27001 Ready", desc: "From gap analysis to full audit preparation support." },
              { icon: TrendingUp, title: "Business Aligned", desc: "Security outcomes that match your growth objectives." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 hover:border-accent/30 hover:shadow-glow transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div className="font-display font-semibold text-base mb-1">{title}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ SERVICES ═══ */}
      <section className="max-w-7xl mx-auto px-6 py-28 border-t border-border/40">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">Services</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold text-silver-gradient">
            End-to-end security services.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            From ISO audit readiness to active cloud security review — expertise built for modern teams.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group relative glass rounded-2xl p-6 hover:border-accent/35 hover:shadow-glow transition-all duration-300 cursor-default"
            >
              {/* Hover shimmer */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 animate-shimmer" />
              </div>

              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-gradient-cyan-soft border border-accent/20 flex items-center justify-center mb-5">
                  <s.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-base font-display font-semibold mb-2">{s.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-xl text-sm font-semibold hover:border-accent/40 hover:bg-secondary/30 transition-all"
          >
            View all services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ═══ SECURITY PROCESS ═══ */}
      <section className="max-w-7xl mx-auto px-6 py-28 border-t border-border/40">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">Our Process</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold text-silver-gradient">
            How we deliver security.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            A clear, repeatable process — from first call to full remediation support.
          </p>
        </div>

        <div className="relative">
          {/* Connector line */}
          <div className="absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent hidden lg:block" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative glass rounded-2xl p-7"
              >
                {/* Step number */}
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center mb-6">
                  <span className="text-sm font-display font-bold text-accent">{p.n}</span>
                </div>
                {/* Large ghost number */}
                <span className="absolute top-3 right-4 text-5xl font-display font-bold text-accent/8 pointer-events-none select-none">
                  {p.n}
                </span>
                <h3 className="font-display text-lg font-semibold mb-3">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ INDUSTRIES ═══ */}
      <section className="max-w-7xl mx-auto px-6 py-28 border-t border-border/40">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">Industries</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold text-silver-gradient">
            Security for every sector.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            We work across industries — from early-stage startups to regulated enterprises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-7 flex items-start gap-5 hover:border-accent/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/15 transition-colors">
                <ind.icon className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-base mb-1.5">{ind.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{ind.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ BLOG PREVIEWS ═══ */}
      <section className="max-w-7xl mx-auto px-6 py-28 border-t border-border/40">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">Security Insights</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-display font-bold text-silver-gradient">
              From the BXIM blog.
            </h2>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-accent font-semibold hover:gap-3 transition-all">
            All articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {posts.map((post, i) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-7 flex flex-col gap-4 hover:border-accent/30 hover:shadow-glow transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
                  {post.tag}
                </span>
                <span className="text-xs text-muted-foreground ml-auto">{post.read} read</span>
              </div>
              <h3 className="font-display font-semibold text-lg leading-snug group-hover:text-accent transition-colors">
                {post.title}
              </h3>
              <div className="mt-auto flex items-center gap-2 text-xs text-muted-foreground">
                <span>{post.date}</span>
                <span>·</span>
                <span>BXIM Research</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section className="max-w-7xl mx-auto px-6 py-12 mb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden glass rounded-3xl p-12 md:p-20 text-center border border-accent/20"
        >
          {/* Background elements */}
          <div className="absolute inset-0 bg-gradient-hero opacity-70" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-accent/20 via-transparent to-transparent" />
          <div className="absolute inset-0 dot-bg opacity-20" />

          <div className="relative">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent/10 border border-accent/30 mb-8 mx-auto">
              <Zap className="w-7 h-7 text-accent" />
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-silver-gradient mb-5 max-w-2xl mx-auto leading-tight">
              Ready to secure your business?
            </h2>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed">
              Book a free 30-minute consultation. We'll review your current security
              posture and outline a practical, actionable path forward.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/book-consultation"
                className="group inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-cyan text-accent-foreground font-semibold rounded-xl hover:shadow-glow transition-all duration-300 hover:scale-105 text-sm"
              >
                Book a Security Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 border border-border bg-card/30 text-foreground font-semibold rounded-xl hover:border-accent/30 hover:bg-card/60 transition-all duration-300 text-sm"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </PageShell>
  );
}
