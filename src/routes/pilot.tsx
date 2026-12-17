import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Loader2, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { MediaFrame } from "@/components/MediaFrame";
import { Reveal } from "@/components/Reveal";
import { Field, FormAlert, Honeypot, inputClass } from "@/components/FormBits";
import { submitContact } from "@/lib/dynamodb";
import { COMPANY, pageHead, SUPPORT } from "@/lib/site";
import { getSource, rememberSource } from "@/lib/source";

export const Route = createFileRoute("/pilot")({
  head: () =>
    pageHead({
      title: "Free 14-Day Customer Support Pilot — BXIM Consultancy",
      description:
        "Try BXIM's 24/7 email, chat and ticket support free for 14 days. No contract, no card. Live within 10 days, handled by an ISO/IEC 27001 certified team.",
      path: "/pilot",
    }),
  component: Pilot,
});

const VOLUMES = ["Under 500", "500 – 2,000", "2,000 – 5,000", "5,000 – 15,000", "Over 15,000"];
const CHANNELS = [
  { value: "email", label: "Email" },
  { value: "chat", label: "Live chat" },
  { value: "tickets", label: "Help-desk tickets" },
  { value: "social", label: "Social DMs" },
] as const;
type Channel = (typeof CHANNELS)[number]["value"];

const EMPTY = { name: "", email: "", company: "", website: "", ticket_volume: "", helpdesk: "", message: "", company_url: "" };

function Pilot() {
  const [form, setForm] = useState(EMPTY);
  const [channels, setChannels] = useState<Channel[]>(["email"]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => rememberSource(), []);

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });
  const toggle = (c: Channel) => setChannels((cs) => (cs.includes(c) ? cs.filter((x) => x !== c) : [...cs, c]));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (channels.length === 0) return;
    setStatus("loading");
    try {
      await submitContact({
        data: {
          ...form,
          need: "support",
          service: "Support outsourcing - pilot",
          phone: "",
          preferred_date: "",
          channels,
          message: form.message || "Pilot request",
          source: getSource(),
        },
      });
      setStatus("success");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  return (
    <PageShell>
      <section className="bg-gradient-hero">
        <div className="container-site grid gap-12 py-14 lg:grid-cols-5 lg:py-20">
          <Reveal className="lg:col-span-2">
            <p className="eyebrow mb-4">Free {SUPPORT.pilotDays}-day pilot</p>
            <h1 className="text-4xl font-bold leading-[1.1] md:text-5xl">See your support handled before you pay a dollar.</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Tell us about your queue. We'll set up a dedicated pilot on your own help desk, run it for {SUPPORT.pilotDays} days, and share the results.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "No contract and no card required",
                "Live on your help desk within 10 days",
                "Daily reporting: response time, resolution, CSAT",
                "NDA and data processing agreement before we start",
                `Then a flat rate from $${SUPPORT.pricePerAgent.toLocaleString("en-US")} per agent per month`,
              ].map((t) => (
                <li key={t} className="flex gap-3 text-navy">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-success" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-center gap-3 rounded-lg border border-border bg-white p-4 text-sm text-muted-foreground">
              <ShieldCheck className="h-8 w-8 shrink-0 text-brand-deep" />
              Your customers' data is handled by an ISO/IEC 27001 certified, DPDP compliant team.
            </div>
            <MediaFrame className="mt-10 hidden lg:block" src="/images/training.jpg" alt="Support agents being trained on a client's processes before go-live" />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-3">
            {status === "success" ? (
              <div className="theme-light rounded-xl border border-border bg-white p-8 shadow-card">
                <FormAlert kind="success">
                  <strong className="block text-base">Pilot request received.</strong>
                  We'll email you within one business day to book a 20-minute setup call.
                </FormAlert>
                <p className="mt-6 text-sm text-muted-foreground">
                  In a hurry? Email <a className="text-brand-deep underline" href={`mailto:${COMPANY.salesEmail}`}>{COMPANY.salesEmail}</a> or{" "}
                  <a className="text-brand-deep underline" href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
                </p>
                <Link to="/customer-support" className="btn-outline mt-6">Back to Customer Support</Link>
              </div>
            ) : (
              <form onSubmit={submit} className="theme-light relative space-y-5 rounded-xl border border-border bg-white p-6 shadow-card md:p-8">
                <h2 className="text-xl font-bold">Request your pilot</h2>
                {status === "error" && (
                  <FormAlert kind="error">
                    Your request didn't send. Please try again, or email <a className="underline" href={`mailto:${COMPANY.salesEmail}`}>{COMPANY.salesEmail}</a>.
                  </FormAlert>
                )}
                <div className="grid gap-5 md:grid-cols-2">
                  <Field id="name" label="Your name" required><input id="name" required autoComplete="name" value={form.name} onChange={set("name")} className={inputClass} /></Field>
                  <Field id="email" label="Work email" required><input id="email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} className={inputClass} /></Field>
                  <Field id="company" label="Brand" required><input id="company" required autoComplete="organization" value={form.company} onChange={set("company")} className={inputClass} /></Field>
                  <Field id="website" label="Website"><input id="website" type="url" placeholder="https://" value={form.website} onChange={set("website")} className={inputClass} /></Field>
                  <Field id="ticket_volume" label="Messages per month" required>
                    <select id="ticket_volume" required value={form.ticket_volume} onChange={set("ticket_volume")} className={inputClass}>
                      <option value="">Choose a range</option>
                      {VOLUMES.map((v) => <option key={v}>{v}</option>)}
                    </select>
                  </Field>
                  <Field id="helpdesk" label="Help desk you use"><input id="helpdesk" placeholder="Gorgias, Zendesk, Freshdesk…" value={form.helpdesk} onChange={set("helpdesk")} className={inputClass} /></Field>
                </div>
                <fieldset>
                  <legend className="mb-2 text-sm font-medium text-navy">Channels to cover <span className="text-destructive" aria-hidden>*</span></legend>
                  <div className="flex flex-wrap gap-2">
                    {CHANNELS.map((c) => (
                      <label key={c.value} className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm transition ${channels.includes(c.value) ? "border-brand bg-brand/5 font-medium text-navy" : "border-border text-slate-600"}`}>
                        <input type="checkbox" checked={channels.includes(c.value)} onChange={() => toggle(c.value)} className="accent-[#2F7FC1]" />
                        {c.label}
                      </label>
                    ))}
                  </div>
                  {channels.length === 0 && <p className="mt-1 text-xs text-destructive">Choose at least one channel.</p>}
                </fieldset>
                <Field id="message" label="Anything we should know?"><textarea id="message" rows={3} value={form.message} onChange={set("message")} className={inputClass} placeholder="Peak dates, languages, current response times…" /></Field>
                <Honeypot value={form.company_url} onChange={(v) => setForm({ ...form, company_url: v })} />
                <button type="submit" disabled={status === "loading"} className="btn-action w-full text-base disabled:opacity-60 md:w-auto">
                  {status === "loading" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Request my free pilot <ArrowRight className="h-4 w-4" /></>}
                </button>
                <p className="text-xs text-muted-foreground">Reply within one business day. We use your details only to set up the pilot.</p>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
