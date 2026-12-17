import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Phone, Mail, MessageCircle, Send, Loader2 } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import { Field, FormAlert, Honeypot, inputClass } from "@/components/FormBits";
import { submitContact } from "@/lib/dynamodb";
import { COMPANY, OFFICES, pageHead } from "@/lib/site";
import { getSource, rememberSource } from "@/lib/source";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: "Contact BXIM Consultancy — Customer Support & Cybersecurity",
      description:
        "Talk to BXIM about 24/7 customer support outsourcing or cybersecurity services. Offices in New Delhi, Greater Noida West and Austin, Texas. Reply within one business day.",
      path: "/contact",
    }),
  component: Contact,
});

const NEEDS = [
  { value: "support", label: "Customer support outsourcing" },
  { value: "security", label: "Cybersecurity & compliance" },
  { value: "other", label: "Something else" },
] as const;

const SERVICES: Record<string, string[]> = {
  support: ["Email support", "Live chat", "Ticket handling", "Peak-season cover", "Not sure yet"],
  security: ["ISO 27001 audit support", "VAPT / web application security", "AWS cloud security", "Infrastructure review", "DPDP compliance", "Security consultation"],
  other: ["General enquiry", "Partnership", "Careers"],
};

type Need = "support" | "security" | "other";
const EMPTY = { name: "", company: "", email: "", phone: "", service: "", message: "", preferred_date: "", need: "" as Need | "", company_url: "" };

function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    rememberSource();
    const need = new URLSearchParams(window.location.search).get("need");
    if (need === "support" || need === "security") setForm((f) => ({ ...f, need }));
  }, []);

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.need) return;
    setStatus("loading");
    try {
      await submitContact({ data: { ...form, need: form.need, source: getSource() } });
      setStatus("success");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you need. We reply within one business day."
        subtitle="Whether you need round-the-clock customer support or a security assessment, you'll hear from a senior person at BXIM, not a bot."
      />

      <section className="container-site grid gap-10 py-16 lg:grid-cols-3 lg:py-20">
        <Reveal className="space-y-4">
          <ContactCard icon={Mail} title="Sales" value={COMPANY.salesEmail} href={`mailto:${COMPANY.salesEmail}`} />
          <ContactCard icon={Mail} title="General" value={COMPANY.email} href={`mailto:${COMPANY.email}`} />
          <ContactCard icon={Phone} title="Phone" value={COMPANY.phone} href={COMPANY.phoneHref} />
          <ContactCard icon={MessageCircle} title="WhatsApp" value="Chat with us" href={COMPANY.whatsapp} />
          <div className="rounded-lg border border-border bg-mist p-5">
            <h2 className="mb-3 text-base font-semibold">Offices</h2>
            <div className="space-y-4 text-sm">
              {OFFICES.map((o) => (
                <address key={o.key} className="not-italic leading-relaxed text-muted-foreground">
                  <span className="block font-semibold text-navy">{o.label}</span>
                  {o.lines.map((l) => <span key={l} className="block">{l}</span>)}
                </address>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-2">
          <form onSubmit={submit} className="relative space-y-5 rounded-lg border border-border bg-white p-6 shadow-card md:p-8" noValidate={false}>
            {status === "success" && <FormAlert kind="success">Thank you — your message is with us. We'll reply within one business day.</FormAlert>}
            {status === "error" && (
              <FormAlert kind="error">
                Your message didn't send. Please try again, or email <a className="underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
              </FormAlert>
            )}

            <fieldset>
              <legend className="mb-2 text-sm font-medium text-navy">What do you need? <span className="text-destructive" aria-hidden>*</span></legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {NEEDS.map((n) => (
                  <label
                    key={n.value}
                    className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2.5 text-sm transition ${
                      form.need === n.value ? "border-brand bg-brand/5 font-medium text-navy" : "border-border text-slate-600 hover:border-brand/50"
                    }`}
                  >
                    <input type="radio" name="need" required value={n.value} checked={form.need === n.value} onChange={() => setForm({ ...form, need: n.value, service: "" })} className="accent-[#2F7FC1]" />
                    {n.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-5 md:grid-cols-2">
              <Field id="name" label="Name" required><input id="name" required autoComplete="name" value={form.name} onChange={set("name")} className={inputClass} /></Field>
              <Field id="company" label="Company"><input id="company" autoComplete="organization" value={form.company} onChange={set("company")} className={inputClass} /></Field>
              <Field id="email" label="Work email" required><input id="email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} className={inputClass} /></Field>
              <Field id="phone" label="Phone"><input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} className={inputClass} /></Field>
              {form.need && (
                <Field id="service" label="Topic">
                  <select id="service" value={form.service} onChange={set("service")} className={inputClass}>
                    <option value="">Choose one</option>
                    {SERVICES[form.need].map((s) => <option key={s}>{s}</option>)}
                  </select>
                </Field>
              )}
              {form.need === "security" && (
                <Field id="preferred_date" label="Preferred call date">
                  <input id="preferred_date" type="date" value={form.preferred_date} onChange={set("preferred_date")} className={inputClass} />
                </Field>
              )}
            </div>
            <Field id="message" label="How can we help?" required>
              <textarea id="message" required rows={5} value={form.message} onChange={set("message")} className={inputClass} />
            </Field>
            <Honeypot value={form.company_url} onChange={(v) => setForm({ ...form, company_url: v })} />
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" disabled={status === "loading" || !form.need} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
                {status === "loading" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Send message <Send className="h-4 w-4" /></>}
              </button>
              <p className="text-xs text-muted-foreground">We use your details only to reply. See our <a href="/privacy-policy" className="underline">privacy policy</a>.</p>
            </div>
          </form>
        </Reveal>
      </section>
    </PageShell>
  );
}

function ContactCard({ icon: Icon, title, value, href }: { icon: typeof Mail; title: string; value: string; href: string }) {
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="lift flex items-center gap-4 rounded-lg border border-border bg-white p-4">
      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand/10 text-brand-deep"><Icon className="h-5 w-5" /></span>
      <span>
        <span className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">{title}</span>
        <span className="block font-medium text-navy">{value}</span>
      </span>
    </a>
  );
}
