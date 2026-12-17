import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calendar, Clock, Shield, CheckCircle2 } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";

export const Route = createFileRoute("/book-consultation")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.bxim.in/book-consultation" }],
    meta: [
      { property: "og:url", content: "https://www.bxim.in/book-consultation" },
      { property: "og:image", content: "https://www.bxim.in/brand/og-default.png" },
      { title: "Book a Security Consultation — BXIM Consultancy" },
      { name: "description", content: "Schedule a free 30-minute cybersecurity consultation with BXIM. We'll review your posture and outline practical next steps." },
      { property: "og:title", content: "Book a Security Consultation" },
      { property: "og:description", content: "Free 30-minute consultation with an OSCP-certified security expert." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Book,
});

function Book() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Book a Call"
        title="Book a Security Consultation."
        subtitle="Schedule a free 30-minute call. We'll review your current security posture and outline a practical path forward."
      />

      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-3 gap-10">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-5">
          {[
            { icon: Clock, title: "30 minutes", body: "A focused call to understand your scope and goals." },
            { icon: Shield, title: "OSCP-led", body: "Speak directly with a certified security professional." },
            { icon: CheckCircle2, title: "No obligation", body: "Free consultation. Walk away with clear next steps." },
          ].map((b) => (
            <div key={b.title} className="glass rounded-2xl p-6">
              <b.icon className="w-7 h-7 text-accent mb-3" />
              <h3 className="font-display font-semibold mb-1">{b.title}</h3>
              <p className="text-sm text-muted-foreground">{b.body}</p>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-2 glass rounded-2xl p-8 md:p-10">
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="w-7 h-7 text-accent" />
            <h2 className="text-2xl font-display font-bold">Pick a time that works for you</h2>
          </div>
          <div className="rounded-xl border border-border bg-card/30 p-2 min-h-[600px]">
            <iframe
              title="Book a consultation with BXIM"
              src="https://calendly.com/bxim"
              className="w-full h-[640px] rounded-lg"
              style={{ minHeight: 600, border: 0 }}
            />
          </div>
          <p className="mt-4 text-xs text-muted-foreground text-center">
            Powered by Calendly
          </p>
        </motion.div>
      </section>
    </PageShell>
  );
}
