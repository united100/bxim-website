import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { submitContact } from "@/lib/dynamodb";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact BXIM Consultancy — Cybersecurity Experts in New Delhi" },
      { name: "description", content: "Get in touch with BXIM Consultancy for cybersecurity, ISO audit, and cloud security services. Based in New Delhi, India." },
      { property: "og:title", content: "Contact BXIM Consultancy" },
      { property: "og:description", content: "Reach out for cybersecurity and ISO audit services." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const services = [
  "ISO Audit Support", "Cybersecurity Consultation", "Web Application Security",
  "Infrastructure Security Review", "AWS Cloud Security", "Other",
];

const EMPTY = { name: "", company: "", email: "", phone: "", service: "", message: "", preferred_date: "" };

function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      await submitContact({ data: form });
      setStatus("success");
      setForm(EMPTY);
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again or email us directly.");
    }
  };

  const input = "w-full px-4 py-3 rounded-lg bg-input/40 border border-border focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all text-foreground placeholder:text-muted-foreground";

  return (
    <PageShell>
      <PageHero eyebrow="Contact" title="Let's talk about your security." subtitle="Tell us about your business and security needs. We'll respond within one business day." />

      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-3 gap-10">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-5">
          {[
            { icon: Phone, title: "Phone", value: "+91 8588080901" },
            { icon: Mail, title: "Email", value: "info@bxim.in" },
            { icon: MapPin, title: "Address", value: "JP Gupta, 74, Krishna Nagar, Anarkali Colony South, New Delhi, East Delhi, Delhi – 110051" },
          ].map((c) => (
            <div key={c.title} className="glass rounded-2xl p-6">
              <c.icon className="w-7 h-7 text-accent mb-3" />
              <h3 className="font-display font-semibold mb-1">{c.title}</h3>
              <p className="text-sm text-muted-foreground">{c.value}</p>
            </div>
          ))}
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          onSubmit={submit}
          className="lg:col-span-2 glass rounded-2xl p-8 space-y-5"
        >
          {status === "success" && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <p className="text-sm font-medium">Message sent! We'll get back to you within one business day.</p>
            </div>
          )}

          {status === "error" && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <p className="text-sm font-medium">{errorMsg}</p>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="text-sm font-medium mb-2 block">Name *</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} placeholder="Your name" />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Company Name</label>
              <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className={input} placeholder="Company" />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Email *</label>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={input} placeholder="you@company.com" />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={input} placeholder="+91 ..." />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Service Required</label>
              <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className={input}>
                <option value="">Select a service</option>
                {services.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Preferred Consultation Date</label>
              <input type="date" value={form.preferred_date} onChange={(e) => setForm({ ...form, preferred_date: e.target.value })} className={input} />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Message *</label>
            <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={input} placeholder="Tell us about your security needs..." />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-cyan text-accent-foreground font-semibold rounded-xl hover:shadow-glow transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "loading"
              ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
              : <>Send Message <Send className="w-4 h-4" /></>}
          </button>
        </motion.form>
      </section>
    </PageShell>
  );
}
