import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { BximWordmark } from "@/components/BximWordmark";

const nav = [
  { to: "/customer-support", label: "Customer Support" },
  { to: "/services", label: "Security Services" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "border-border shadow-card" : "border-transparent"
      }`}
    >
      <div className="container-site flex h-[72px] items-center justify-between gap-6">
        <Link to="/" aria-label="BXIM Consultancy — Home" className="shrink-0">
          <BximWordmark height={46} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-md px-3 py-2 text-[15px] font-medium text-slate-600 transition-colors hover:text-brand-deep"
              activeProps={{ className: "rounded-md px-3 py-2 text-[15px] font-semibold text-brand-deep" }}
            >
              {n.label}
            </Link>
          ))}
          <Link to="/pilot" className="btn-action ml-3 !py-2.5 text-[15px]">
            Start free pilot <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-navy lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-white lg:hidden">
          <nav className="container-site flex flex-col py-3" aria-label="Mobile">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-base font-medium text-navy hover:bg-mist"
              >
                {n.label}
              </Link>
            ))}
            <Link to="/pilot" onClick={() => setOpen(false)} className="btn-action mt-2">
              Start free pilot
            </Link>
            <Link to="/book-consultation" onClick={() => setOpen(false)} className="btn-outline mt-2">
              Book a security consultation
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
