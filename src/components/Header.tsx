import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { BximWordmark } from "@/components/BximWordmark";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/iso-audit", label: "ISO Audit" },
  { to: "/cloud-security", label: "Cloud Security" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "bg-background/95 py-2 border-border shadow-card backdrop-blur-xl"
          : "py-2 bg-background/90 border-border/70 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center group shrink-0 transition-opacity duration-200 hover:opacity-90"
          aria-label="BXIM Consultancy — Home"
        >
          <BximWordmark height={62} className="w-[111px]" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-3 py-2 text-sm font-semibold text-muted-foreground hover:text-accent transition-colors rounded-lg hover:bg-secondary"
              activeProps={{ className: "px-3 py-2 text-sm font-semibold text-accent rounded-lg bg-secondary" }}
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/book-consultation"
            className="ml-4 px-5 py-2.5 text-sm font-semibold bg-primary text-primary-foreground rounded-lg shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-0.5"
          >
            Book Consultation
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 text-foreground rounded-lg hover:bg-secondary/50 transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-background mt-2 mx-4 rounded-xl p-3 flex flex-col gap-1 border border-border shadow-card animate-in fade-in slide-in-from-top-3 duration-200">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-xl text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-secondary/60 transition-colors"
            >
              {n.label}
            </Link>
          ))}
          <div className="h-px bg-border/50 my-1" />
          <Link
            to="/book-consultation"
            onClick={() => setOpen(false)}
            className="px-4 py-3 text-center text-sm font-semibold bg-primary text-primary-foreground rounded-lg"
          >
            Book Consultation
          </Link>
        </div>
      )}
    </header>
  );
}
