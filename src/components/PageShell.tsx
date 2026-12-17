import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { COMPANY } from "@/lib/site";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1 pt-[72px]">{children}</main>
      <Footer />

      {/* WhatsApp quick contact */}
      <a
        href={COMPANY.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with BXIM on WhatsApp"
        className="fixed bottom-20 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-glow-lg transition-transform hover:scale-105 md:bottom-6 md:right-6"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      {/* Sticky pilot call-to-action on mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0A1322]/90 p-3 backdrop-blur-xl md:hidden">
        <Link to="/pilot" className="btn-action w-full">Start free 14-day pilot</Link>
      </div>
      <div className="h-16 md:hidden" aria-hidden />
    </div>
  );
}

export function PageHero({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="border-b border-border bg-gradient-hero">
      <div className="container-site py-16 md:py-20">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="max-w-4xl text-4xl font-bold leading-[1.1] md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{subtitle}</p>}
      </div>
    </section>
  );
}
