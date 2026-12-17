import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight, Check, Headphones, ShieldCheck, Cloud, FileCheck, Globe, Server, Scale,
  ShoppingCart, Landmark, Layers, Building2, HeartPulse, Users, Award,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Reveal, SectionHeader } from "@/components/Reveal";
import { MediaFrame, FloatingStat } from "@/components/MediaFrame";
import { CountUp } from "@/components/CountUp";
import { getPublishedPosts } from "@/lib/posts";
import { COMPANY, pageHead, SUPPORT } from "@/lib/site";
import { format } from "date-fns";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "BXIM Consultancy — 24/7 Customer Support & Cybersecurity",
      description:
        "Scalable 24/7 customer support for e-commerce brands and cybersecurity services — ISO 27001, VAPT, AWS security and DPDP compliance — from an ISO/IEC 27001 certified firm.",
      path: "/",
    }),
  loader: async () => {
    try {
      return { posts: (await getPublishedPosts()).slice(0, 3) };
    } catch {
      return { posts: [] };
    }
  },
  component: Home,
});

const ease = [0.22, 1, 0.36, 1] as const;

function Home() {
  const { posts } = Route.useLoaderData();
  return (
    <PageShell>
      <Hero />
      <CredentialBand />
      <TwoServices />
      <WhyBxim />
      <SecurityProcess />
      <Industries />
      {posts.length > 0 && <Insights posts={posts} />}
      <Closing />
    </PageShell>
  );
}

/* ─── Hero ─────────────────────────────────────────────── */
function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div aria-hidden className="absolute inset-0 grid-bg opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-site relative grid items-center gap-14 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow mb-4">Customer support · Cybersecurity · Compliance</p>
            <h1 className="text-4xl font-bold leading-[1.06] md:text-[3.5rem]">
              Secure customer support and <span className="text-gradient">cybersecurity</span> for growing brands.
            </h1>
            <motion.span
              aria-hidden
              className="mt-5 block h-1 rounded bg-brand"
              initial={reduce ? false : { width: 0 }}
              animate={{ width: 96 }}
              transition={{ duration: 0.8, delay: 0.3, ease }}
            />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              BXIM answers your customers around the clock and protects the systems behind them. One firm, ISO/IEC 27001 certified, led by an
              OSCP-certified security engineer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/pilot" className="btn-action text-base">Start free 14-day pilot <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/book-consultation" className="btn-outline text-base">Book a security consultation</Link>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-6">
              {[
                { v: <>24/7</>, l: "Support coverage" },
                { v: <CountUp to={10} suffix=" days" />, l: "To go live" },
                { v: <CountUp to={500} suffix="%" />, l: "Peak scaling" },
              ].map((x) => (
                <div key={x.l}>
                  <dt className="text-2xl font-bold text-white md:text-3xl" style={{ fontFamily: "var(--font-display)" }}>{x.v}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{x.l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <Reveal delay={0.12}>
            <MediaFrame src="/images/home-team.jpg" alt="BXIM team reviewing a client's support and security dashboard" priority ratio="4 / 3">
              <FloatingStat className="-left-4 bottom-6 md:-left-8" icon={<Headphones className="h-5 w-5 text-brand-deep" />} title="24/7/365" text="Email, chat and tickets" />
              <FloatingStat className="-right-3 top-6 md:-right-6" icon={<ShieldCheck className="h-5 w-5 text-success" />} title="ISO/IEC 27001" text="Certified operations" />
            </MediaFrame>
          </Reveal>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:col-span-12">
          <ServiceTile
            from={-24}
            icon={Headphones}
            label="For e-commerce brands"
            title="24/7 customer support"
            text={`Email, chat and tickets, live in 10 days. From $${SUPPORT.pricePerAgent.toLocaleString("en-US")}/agent/month.`}
            to="/customer-support"
          />
          <ServiceTile
            from={24}
            icon={ShieldCheck}
            label="For SaaS, fintech and enterprises"
            title="Cybersecurity & compliance"
            text="ISO 27001, VAPT, AWS security and DPDP readiness."
            to="/services"
          />
        </div>
      </div>
    </section>
  );
}

function ServiceTile({ from, icon: Icon, label, title, text, to }: { from: number; icon: typeof Headphones; label: string; title: string; text: string; to: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : { opacity: 0, x: from }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.25, ease }}>
      <Link to={to} className="lift group flex gap-4 rounded-lg border border-border bg-white p-6">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand-deep"><Icon className="h-6 w-6" /></span>
        <span>
          <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
          <span className="mt-1 block text-xl font-bold text-navy" style={{ fontFamily: "var(--font-display)" }}>{title}</span>
          <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{text}</span>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-deep">
            Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </span>
      </Link>
    </motion.div>
  );
}

/* ─── Credentials ───────────────────────────────────────── */
function CredentialBand() {
  const items = [
    { icon: Award, t: "ISO/IEC 27001 Certified" },
    { icon: Scale, t: "DPDP Compliant" },
    { icon: ShieldCheck, t: "OSCP-led security team" },
    { icon: Cloud, t: "AWS Security Specialty" },
    { icon: Building2, t: "DPIIT Recognised · MSME" },
    { icon: Globe, t: "Offices in India and the US" },
  ];
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-12 pr-12" aria-hidden={hidden || undefined}>
      {items.map((x) => (
        <li key={x.t} className="flex items-center gap-2.5 whitespace-nowrap text-sm font-medium text-slate-200">
          <x.icon className="h-4 w-4 shrink-0 text-brand" /> {x.t}
        </li>
      ))}
    </ul>
  );
  return (
    <section className="theme-dark border-y border-white/10 py-5" aria-label="Credentials">
      <div className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="marquee">{row(false)}{row(true)}</div>
      </div>
    </section>
  );
}

/* ─── Two services in detail ────────────────────────────── */
function TwoServices() {
  const cols = [
    {
      eyebrow: "Customer Support",
      title: "Never miss a customer message, day or night.",
      points: ["24/7 email, chat and ticket support", "No premium for nights or weekends", "Scale 100–500% within 10 days for peaks", "Works inside Gorgias, Zendesk, Freshdesk"],
      to: "/customer-support",
      cta: "Explore customer support",
    },
    {
      eyebrow: "Security Services",
      title: "Find and fix risk before an auditor or attacker does.",
      points: ["ISO 27001 audit readiness and support", "VAPT and web application testing", "AWS cloud security reviews", "DPDP Act compliance programmes"],
      to: "/services",
      cta: "Explore security services",
    },
  ];
  return (
    <section className="container-site py-20">
      <SectionHeader eyebrow="What we do" title="Two services, one standard of care." intro="Support teams see your customers' data. Security teams protect it. We do both, to the same certified standard." />
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {cols.map((c, i) => (
          <Reveal key={c.eyebrow} delay={i * 0.08}>
            <article className="h-full rounded-lg border border-border bg-white p-8">
              <p className="eyebrow">{c.eyebrow}</p>
              <h3 className="mt-3 text-2xl font-bold">{c.title}</h3>
              <ul className="mt-6 space-y-3 text-navy">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-success" /> {p}</li>
                ))}
              </ul>
              <Link to={c.to} className="btn-outline mt-8">{c.cta} <ArrowRight className="h-4 w-4" /></Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─── Why BXIM ─────────────────────────────────────────── */
function WhyBxim() {
  return (
    <section className="bg-mist py-20">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <SectionHeader
          eyebrow="Why BXIM"
          title="Founder-led, security-first, accountable."
          intro={`BXIM is led by ${COMPANY.founder}, ${COMPANY.founderTitle}, an OSCP and AWS Security Specialty certified engineer. Every engagement is scoped in writing, reported transparently and run under ISO/IEC 27001 controls.`}
        />
        <Reveal delay={0.08}>
          <dl className="grid gap-4 sm:grid-cols-2">
            {[
              { k: "Written scope", v: "We only touch what you have approved, in writing." },
              { k: "Senior oversight", v: "A senior lead reviews every report and every escalation." },
              { k: "Plain reporting", v: "Findings and support metrics you can act on, not filler." },
              { k: "Two jurisdictions", v: "Indian company with a US entity in Austin, Texas." },
            ].map((x) => (
              <div key={x.k} className="rounded-lg border border-border bg-white p-5">
                <dt className="font-semibold text-navy">{x.k}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{x.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Security engagement process (line draws left to right) ── */
function SecurityProcess() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const steps = [
    { icon: FileCheck, t: "Scope", d: "Agree systems, rules of engagement and success criteria in writing." },
    { icon: Server, t: "Assess", d: "Hands-on testing of applications, cloud and infrastructure." },
    { icon: Layers, t: "Report", d: "Prioritised findings with business impact and clear fixes." },
    { icon: ShieldCheck, t: "Remediate", d: "We support your team and re-test until fixes are verified." },
  ];
  const show = inView || !!reduce;
  return (
    <section className="container-site py-20">
      <SectionHeader eyebrow="Security engagements" title="A clear, four-step process." />
      <ol ref={ref} className="relative mt-12 grid gap-8 md:grid-cols-4">
        <motion.span aria-hidden className="absolute left-0 top-6 hidden h-0.5 bg-brand md:block"
          initial={reduce ? false : { width: "0%" }} animate={show ? { width: "100%" } : undefined} transition={{ duration: 1.2, ease }} />
        {steps.map((s, i) => (
          <motion.li key={s.t} className="relative"
            initial={reduce ? false : { opacity: 0, y: 12 }} animate={show ? { opacity: 1, y: 0 } : undefined} transition={{ delay: 0.2 + i * 0.22, duration: 0.45, ease }}>
            <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand bg-white text-brand-deep"><s.icon className="h-5 w-5" /></span>
            <h3 className="mt-4 text-lg font-bold">{i + 1}. {s.t}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* ─── Industries ───────────────────────────────────────── */
function Industries() {
  const items = [
    { icon: ShoppingCart, t: "E-commerce & D2C", d: "24/7 support and PCI-DSS aligned security reviews." },
    { icon: Layers, t: "SaaS & technology", d: "Application security, cloud reviews and ISO 27001." },
    { icon: Landmark, t: "Fintech & BFSI", d: "API security, regulatory compliance and data protection." },
    { icon: HeartPulse, t: "Healthcare", d: "HIPAA-aligned reviews and patient data protection." },
    { icon: Building2, t: "Enterprise", d: "Security programmes, audits and governance." },
    { icon: Users, t: "Agencies", d: "White-label support and client security advisory." },
  ];
  return (
    <section className="border-y border-border bg-white py-20">
      <div className="container-site">
        <SectionHeader eyebrow="Industries" title="Built for regulated and fast-growing businesses." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((x, i) => (
            <Reveal key={x.t} delay={(i % 3) * 0.05}>
              <div className="flex h-full gap-4 rounded-lg border border-border p-5">
                <x.icon className="h-6 w-6 shrink-0 text-brand-deep" />
                <div>
                  <h3 className="font-bold">{x.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{x.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Insights ─────────────────────────────────────────── */
type PostLite = { id: string; slug: string; title: string; excerpt: string; category: string; published_at: string | null };
function Insights({ posts }: { posts: PostLite[] }) {
  return (
    <section className="container-site py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader eyebrow="Insights" title="Practical guidance from our team." />
        <Link to="/blog" className="inline-flex items-center gap-1 font-semibold text-brand-deep">All insights <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <Link to="/blog/$slug" params={{ slug: p.slug }} className="lift flex h-full flex-col rounded-lg border border-border bg-white p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-deep">{p.category}</span>
              <h3 className="mt-2 text-lg font-bold leading-snug">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>
              {p.published_at && <span className="mt-4 text-xs text-muted-foreground">{format(new Date(p.published_at), "d MMM yyyy")}</span>}
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─── Closing ──────────────────────────────────────────── */
function Closing() {
  return (
    <section className="container-site pb-20">
      <Reveal className="grid gap-6 theme-dark glow-panel rounded-2xl p-8 md:grid-cols-2 md:p-12">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl" style={{ color: "#fff" }}>Need round-the-clock support?</h2>
          <p className="mt-3 text-slate-300">Try a dedicated team on your own help desk, free for 14 days.</p>
          <Link to="/pilot" className="btn-action mt-6">Start free pilot <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="border-t border-white/10 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <h2 className="text-2xl font-bold md:text-3xl" style={{ color: "#fff" }}>Need a security review?</h2>
          <p className="mt-3 text-slate-300">Book a free 30-minute consultation with our security lead.</p>
          <Link to="/book-consultation" className="btn-outline mt-6">Book consultation</Link>
        </div>
      </Reveal>
    </section>
  );
}
