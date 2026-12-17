import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FileText, Mail } from "lucide-react";
import { COMPANY } from "@/lib/site";

const slug = (n: ReactNode) =>
  typeof n === "string" ? n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") : undefined;

export const H2 = ({ children }: { children: ReactNode }) => (
  <h2 id={slug(children)} className="mt-14 scroll-mt-28 border-b border-border pb-3 text-2xl font-bold text-navy first:mt-0">
    {children}
  </h2>
);
export const H3 = ({ children }: { children: ReactNode }) => <h3 className="mb-3 mt-7 text-lg font-bold text-navy">{children}</h3>;
export const P = ({ children }: { children: ReactNode }) => <p className="mb-4 leading-relaxed text-slate">{children}</p>;
export const UL = ({ children }: { children: ReactNode }) => (
  <ul className="mb-4 ml-5 list-outside list-disc space-y-2 leading-relaxed text-slate marker:text-brand">{children}</ul>
);
export const LI = ({ children }: { children: ReactNode }) => <li>{children}</li>;
export const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="font-medium text-brand-deep underline underline-offset-2 hover:text-navy">{children}</a>
);

const POLICIES = [
  { to: "/terms", label: "Terms & Conditions" },
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/refund-policy", label: "Refund Policy" },
] as const;

/** Two-column legal layout: sticky contents + other policies on the left, the policy text on the right. */
export function LegalLayout({ current, children }: { current: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [toc, setToc] = useState<{ id: string; text: string }[]>([]);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const hs = Array.from(ref.current?.querySelectorAll("h2[id]") ?? []) as HTMLElement[];
    setToc(hs.map((h) => ({ id: h.id, text: h.textContent ?? "" })));
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -70% 0px" },
    );
    hs.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, []);

  return (
    <section className="container-site grid gap-12 py-16 lg:grid-cols-[260px_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-28 space-y-6">
          {toc.length > 0 && (
            <nav aria-label="On this page">
              <p className="eyebrow mb-3">On this page</p>
              <ol className="max-h-[50vh] space-y-1 overflow-y-auto border-l border-border text-sm">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      className={`-ml-px block border-l-2 py-1 pl-3 transition-colors ${
                        active === t.id ? "border-brand font-semibold text-navy" : "border-transparent text-muted-foreground hover:text-navy"
                      }`}
                    >
                      {t.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="rounded-lg border border-border bg-mist p-5 text-sm">
            <p className="font-semibold text-navy">Other policies</p>
            <ul className="mt-3 space-y-2">
              {POLICIES.filter((p) => p.to !== current).map((p) => (
                <li key={p.to}>
                  <Link to={p.to} className="inline-flex items-center gap-2 text-brand-deep hover:text-navy">
                    <FileText className="h-4 w-4" /> {p.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a href={`mailto:${COMPANY.email}`} className="mt-4 inline-flex items-center gap-2 text-muted-foreground hover:text-navy">
              <Mail className="h-4 w-4" /> {COMPANY.email}
            </a>
          </div>
        </div>
      </aside>
      <article ref={ref} className="max-w-3xl">{children}</article>
    </section>
  );
}

export const legalBox = "rounded-lg border border-border bg-mist";
