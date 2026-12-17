import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock, Gauge, FileText, Lock, ShieldCheck, Headphones, BarChart3, Moon } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Reveal, SectionHeader } from "@/components/Reveal";
import { MediaFrame, FloatingStat } from "@/components/MediaFrame";
import { CoverageClock, CostEstimator, OnboardingTimeline, PeakScaling, TicketFlow } from "@/components/SupportVisuals";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { COMPANY, pageHead, SITE_URL, SUPPORT } from "@/lib/site";

const FAQ = [
  {
    q: "What does the free 14-day pilot include?",
    a: "A dedicated pilot on your own help desk covering the channels you choose, with daily reports on response time, resolution and customer satisfaction. There is no contract and no card required.",
  },
  {
    q: "How is pricing calculated?",
    a: `A single flat fee from $${SUPPORT.pricePerAgent.toLocaleString("en-US")} per agent per month. Night, weekend and holiday coverage are included, and there is no overtime loading. You receive one invoice a month.`,
  },
  {
    q: "Which time zones and hours do you cover?",
    a: "All 24 hours, seven days a week, across US Eastern, Central, Mountain and Pacific time. You choose which hours need the most agents.",
  },
  {
    q: "Which help desks do you work in?",
    a: "We work inside your existing tools, including Gorgias, Zendesk, Freshdesk, Shopify Inbox, Help Scout and Re:amaze, using your macros and tone of voice.",
  },
  {
    q: "How do you protect our customers' data?",
    a: "BXIM is ISO/IEC 27001 certified and DPDP compliant. We sign an NDA and a data processing agreement before access, use role-based accounts on your systems, work from a secured office on a leased line, and remove access the day an engagement ends.",
  },
  {
    q: "How quickly can you add agents for a sale or holiday?",
    a: "We can increase capacity by 100% to 500% within 10 days for peaks such as Valentine's Day, Black Friday, Cyber Monday and product launches. Tell us the dates and we plan ahead.",
  },
  {
    q: "What is the minimum contract after the pilot?",
    a: "Month-to-month. We earn the next month by the results of this one.",
  },
];

export const Route = createFileRoute("/customer-support")({
  head: () => {
    const h = pageHead({
      title: "24/7 Customer Support Outsourcing for E-commerce — BXIM Consultancy",
      description: `Scalable 24/7 email, chat and ticket support for e-commerce brands, live within 10 days. Flat fee from $${SUPPORT.pricePerAgent.toLocaleString("en-US")} per agent per month. ISO/IEC 27001 certified. Free 14-day pilot.`,
      path: "/customer-support",
    });
    return {
      ...h,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                name: "24/7 customer support outsourcing",
                serviceType: "Customer support outsourcing",
                provider: { "@id": `${SITE_URL}/#organization` },
                areaServed: ["US", "IN"],
                offers: {
                  "@type": "Offer",
                  priceCurrency: "USD",
                  price: SUPPORT.pricePerAgent,
                  priceSpecification: { "@type": "UnitPriceSpecification", price: SUPPORT.pricePerAgent, priceCurrency: "USD", unitText: "per agent per month" },
                },
              },
              {
                "@type": "FAQPage",
                mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
              },
            ],
          }),
        },
      ],
    };
  },
  component: CustomerSupport,
});

function CustomerSupport() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="bg-gradient-hero">
        <div className="container-site grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <Reveal>
            <p className="eyebrow mb-4">Customer support for e-commerce brands</p>
            <h1 className="text-4xl font-bold leading-[1.08] md:text-[3.25rem]">{SUPPORT.headline}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Email, chat and ticket support around the clock, handled by trained agents inside your own help desk — at one flat
              monthly rate, with no premium for nights or weekends.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/pilot" className="btn-action text-base">Start free {SUPPORT.pilotDays}-day pilot <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/customer-support" hash="pricing" className="btn-outline text-base">See pricing</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy">
              {["No contract", "Live in 10 days", "ISO/IEC 27001 certified"].map((t) => (
                <li key={t} className="flex items-center gap-1.5"><Check className="h-4 w-4 text-success" /> {t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <MediaFrame src="/images/support-team.jpg" alt="BXIM support agents answering customer emails and chats" priority>
              <FloatingStat className="-left-4 bottom-6 md:-left-8" icon={<Clock className="h-5 w-5 text-brand-deep" />} title="Live in 10 days" text="On your own help desk" />
              <FloatingStat className="-right-3 top-6 md:-right-6" icon={<Check className="h-5 w-5 text-success" />} title={`$${SUPPORT.pricePerAgent.toLocaleString("en-US")}/agent`} text="Flat monthly rate" />
            </MediaFrame>
          </Reveal>
        </div>
      </section>

      {/* Problems we solve */}
      <section className="container-site py-20">
        <SectionHeader eyebrow="Why brands outsource to BXIM" title="Every message answered, without hiring a night shift." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: Moon, title: "One flat rate, any hour", text: "24/7 coverage with no premium for night, weekend or holiday shifts and no overtime loading. One invoice a month." },
            { icon: Gauge, title: "Peak-ready in 10 days", text: "Scale capacity by 100% to 500% within 10 days for Valentine's Day, Black Friday, Cyber Monday and launches." },
            { icon: Lock, title: "Security-first by design", text: "Run by a cybersecurity firm: ISO/IEC 27001 certified, DPDP compliant, with NDAs and data processing agreements." },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <article className="lift h-full rounded-lg border border-border bg-white p-6">
                <c.icon className="h-7 w-7 text-brand-deep" />
                <h3 className="mt-4 text-xl font-bold">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Coverage */}
      <section className="border-y border-border bg-white py-20">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal><CoverageClock /></Reveal>
          <SectionHeader eyebrow="Round-the-clock coverage" title="US daytime, nights and weekends — all covered." intro="Our teams work in shifts across time zones, so a customer who writes at 3 a.m. gets the same quality answer as one who writes at noon. Same flat rate for every hour." />
        </div>
      </section>

      {/* How it works */}
      <section className="bg-mist py-20">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <SectionHeader eyebrow="How support runs" title="Every channel, one queue, resolved." intro="Our agents work inside your help desk with your macros and tone, so customers never notice the hand-off — only the faster replies." />
          <Reveal delay={0.08}><TicketFlow /></Reveal>
        </div>
      </section>

      {/* Peak scaling */}
      <section className="container-site grid items-center gap-12 py-20 lg:grid-cols-2">
        <Reveal><PeakScaling /></Reveal>
        <div>
          <SectionHeader eyebrow="Peak seasons" title="From 1× to 5× capacity within 10 days." intro="Tell us your sale dates. We add trained agents ahead of the spike and scale back afterwards, so you pay for peak cover only when you need it." />
          <Reveal delay={0.1}>
            <Link to="/pilot" className="btn-outline mt-8">Plan your next peak <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      {/* Onboarding */}
      <section className="border-y border-border bg-white py-20">
        <div className="container-site">
          <SectionHeader eyebrow="Onboarding" title="Live on your help desk in 10 days." />
          <div className="mt-12"><OnboardingTimeline /></div>
        </div>
      </section>

      {/* Reporting + tools */}
      <section className="container-site grid gap-10 py-20 lg:grid-cols-2">
        <Reveal>
          <article className="h-full rounded-lg border border-border bg-white p-8">
            <BarChart3 className="h-7 w-7 text-brand-deep" />
            <h2 className="mt-4 text-2xl font-bold">Reporting you can hold us to</h2>
            <ul className="mt-5 space-y-3 text-navy">
              {["Ticket volumes by channel and hour", "First response and resolution times", "SLA performance against written targets", "Customer satisfaction (CSAT)", "Weekly review call with your account lead"].map((t) => (
                <li key={t} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-success" /> {t}</li>
              ))}
            </ul>
          </article>
        </Reveal>
        <Reveal delay={0.08}>
          <article className="h-full rounded-lg border border-border bg-white p-8">
            <Headphones className="h-7 w-7 text-brand-deep" />
            <h2 className="mt-4 text-2xl font-bold">We work in your tools</h2>
            <p className="mt-3 text-muted-foreground">No migration and no new software. Our agents log in to the help desk you already use.</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["Gorgias", "Zendesk", "Freshdesk", "Shopify Inbox", "Help Scout", "Re:amaze", "Intercom"].map((t) => (
                <li key={t} className="rounded-md border border-border bg-mist px-3 py-1.5 text-sm font-medium text-navy">{t}</li>
              ))}
            </ul>
          </article>
        </Reveal>
      </section>

      {/* Data security */}
      <section className="theme-dark py-20">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow mb-3" style={{ color: "#7DB9E8" }}>Data security</p>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl" style={{ color: "#fff" }}>Your customers' data, handled by a security firm.</h2>
            <p className="mt-4 text-lg leading-relaxed">
              BXIM's core business is cybersecurity. The same controls we audit for clients protect every conversation our agents handle.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: ShieldCheck, t: "ISO/IEC 27001 certified" },
                { icon: FileText, t: "DPDP compliant, NDA and DPA signed" },
                { icon: Lock, t: "Role-based access on your systems" },
                { icon: Clock, t: "Access removed the day work ends" },
              ].map((x) => (
                <li key={x.t} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-white">
                  <x.icon className="h-5 w-5 shrink-0 text-brand" /> {x.t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container-site scroll-mt-24 py-20">
        <SectionHeader eyebrow="Pricing" title="One flat rate. Every hour included." center />
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-lg border-2 border-brand bg-white p-8 shadow-card">
              <p className="text-sm font-semibold text-brand-deep">Dedicated agent</p>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="text-sm text-muted-foreground">from</span>
                <span className="text-5xl font-bold text-navy" style={{ fontFamily: "var(--font-display)" }}>${SUPPORT.pricePerAgent.toLocaleString("en-US")}</span>
                <span className="text-muted-foreground">/ agent / month</span>
              </p>
              <ul className="mt-6 space-y-2.5 text-navy">
                {["Email, chat and tickets", "24/7 including nights and weekends", "No overtime or holiday premium", "Daily reporting and weekly review", "Month-to-month after the pilot"].map((t) => (
                  <li key={t} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-success" /> {t}</li>
                ))}
              </ul>
              <Link to="/pilot" className="btn-action mt-8 w-full">Start free {SUPPORT.pilotDays}-day pilot</Link>
            </article>
          </Reveal>
          <Reveal delay={0.08}><CostEstimator rate={SUPPORT.pricePerAgent} /></Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-20">
        <div className="container-site max-w-3xl">
          <SectionHeader eyebrow="Questions" title="Frequently asked questions" center />
          <Reveal delay={0.05}>
            <Accordion type="single" collapsible className="mt-10 rounded-lg border border-border bg-white px-6">
              {FAQ.map((f, i) => (
                <AccordionItem key={f.q} value={`q${i}`}>
                  <AccordionTrigger className="text-left text-base font-semibold text-navy">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="container-site py-20">
        <Reveal className="theme-dark glow-panel rounded-2xl p-10 text-center md:p-14">
          <h2 className="text-3xl font-bold md:text-4xl" style={{ color: "#fff" }}>See it working on your own queue.</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">Fourteen days on your own help desk, with your customers and your macros. No cost and no commitment.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/pilot" className="btn-action text-base">Start free pilot <ArrowRight className="h-4 w-4" /></Link>
            <a href={`mailto:${COMPANY.salesEmail}`} className="btn-outline text-base">Email {COMPANY.salesEmail}</a>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
