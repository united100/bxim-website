import { Header } from "./Header";
import { Footer } from "./Footer";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-secondary/45">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24">
        {eyebrow && (
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent border border-accent/30 bg-background rounded-full mb-5">
            {eyebrow}
          </span>
        )}
        <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground max-w-4xl leading-[1.08]">{title}</h1>
        {subtitle && <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">{subtitle}</p>}
      </div>
    </section>
  );
}
