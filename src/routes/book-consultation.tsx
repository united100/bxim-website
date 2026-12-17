import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Clock, ShieldCheck, CheckCircle2, Headphones, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import { MediaFrame } from "@/components/MediaFrame";
import { pageHead, SUPPORT } from "@/lib/site";

const CALENDLY_URL = "https://calendly.com/manas-g";

export const Route = createFileRoute("/book-consultation")({
  head: () =>
    pageHead({
      title: "Book a Security Consultation — BXIM Consultancy",
      description:
        "Schedule a free 30-minute cybersecurity consultation with BXIM's OSCP-certified team. We review your security posture and outline practical next steps.",
      path: "/book-consultation",
    }),
  component: Book,
});

function Book() {
  return (
    <PageShell>
      <section className="bg-gradient-hero">
        <div className="container-site grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">
          <Reveal>
            <p className="eyebrow mb-4">Free security consultation</p>
            <h1 className="text-4xl font-bold leading-[1.08] md:text-5xl">Talk to a security engineer, not a salesperson.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              A focused 30-minute call to understand your systems, your compliance deadlines and your biggest risks. You leave with clear,
              practical next steps, whether or not you work with us.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Clock, t: "30 minutes" },
                { icon: ShieldCheck, t: "OSCP-led" },
                { icon: CheckCircle2, t: "No obligation" },
              ].map((b) => (
                <li key={b.t} className="flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-3 text-sm font-semibold text-navy">
                  <b.icon className="h-5 w-5 text-brand-deep" /> {b.t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <MediaFrame src="/images/iso-audit.jpg" alt="BXIM consultant reviewing a security assessment with a client" priority />
          </Reveal>
        </div>
      </section>

      <section className="container-site grid gap-10 py-20 lg:grid-cols-3">
        <Reveal className="space-y-5">
          <h2 className="text-2xl font-bold">What we'll cover</h2>
          <ul className="space-y-4 text-muted-foreground">
            {[
              "Your current setup: cloud, applications and access",
              "Compliance goals: ISO 27001, DPDP, client audits",
              "Top risks and quick wins you can act on now",
              "Whether a VAPT, audit or cloud review makes sense",
            ].map((t) => (
              <li key={t} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" /> {t}</li>
            ))}
          </ul>
          <div className="rounded-lg border border-border bg-mist p-5">
            <Headphones className="h-6 w-6 text-brand-deep" />
            <p className="mt-3 font-semibold text-navy">Looking for customer support instead?</p>
            <p className="mt-1 text-sm text-muted-foreground">Start a free {SUPPORT.pilotDays}-day support pilot on your own help desk.</p>
            <Link to="/pilot" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-deep">
              Start free pilot <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-white p-6 shadow-card md:p-8">
            <div className="mb-5 flex items-center gap-3">
              <Calendar className="h-6 w-6 text-brand-deep" />
              <h2 className="text-2xl font-bold">Pick a time that works for you</h2>
            </div>
            <iframe
              title="Book a consultation with BXIM"
              src={`${CALENDLY_URL}?hide_gdpr_banner=1&primary_color=2f7fc1`}
              className="h-[680px] w-full rounded-lg border border-border"
              loading="lazy"
            />
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Calendar not loading? <a className="font-semibold text-brand-deep underline" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Open the booking page</a>.
            </p>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
