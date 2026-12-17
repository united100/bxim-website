import { Link } from "@tanstack/react-router";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { BximWordmark } from "@/components/BximWordmark";
import { COMPANY, OFFICES } from "@/lib/site";

const supportLinks = [
  { to: "/customer-support", label: "24/7 Customer Support" },
  { to: "/customer-support", hash: "pricing", label: "Pricing" },
  { to: "/pilot", label: "Free 14-day pilot" },
] as const;

const securityLinks = [
  { to: "/services", label: "All security services" },
  { to: "/iso-audit", label: "ISO 27001 audit support" },
  { to: "/cloud-security", label: "AWS cloud security" },
  { to: "/services", hash: "web-application-security", label: "Web application security" },
  { to: "/services", hash: "infrastructure-review", label: "Infrastructure review" },
  { to: "/book-consultation", label: "Book a consultation" },
] as const;

const companyLinks = [
  { to: "/about", label: "About BXIM" },
  { to: "/blog", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070E1A] text-slate-300">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <BximWordmark tone="light" height={56} />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
            Secure customer support and cybersecurity for growing brands. Customer data handled by an
            ISO/IEC 27001 certified, DPDP compliant team.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {COMPANY.credentials.map((c) => (
              <li key={c} className="rounded border border-white/15 px-2 py-1 text-xs text-slate-300">
                {c}
              </li>
            ))}
          </ul>
        </div>

        <FooterCol title="Customer Support" links={supportLinks} className="lg:col-span-2" />
        <FooterCol title="Security" links={securityLinks} className="lg:col-span-3" />
        <div className="lg:col-span-3">
          <FooterCol title="Company" links={companyLinks} />
          <ul className="mt-6 space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${COMPANY.salesEmail}`} className="inline-flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4 text-brand" /> {COMPANY.salesEmail}
              </a>
            </li>
            <li>
              <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4 text-brand" /> {COMPANY.email}
              </a>
            </li>
            <li>
              <a href={COMPANY.phoneHref} className="inline-flex items-center gap-2 hover:text-white">
                <Phone className="h-4 w-4 text-brand" /> {COMPANY.phone}
              </a>
            </li>
            <li>
              <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                <MessageCircle className="h-4 w-4 text-brand" /> WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site grid gap-6 py-8 text-xs text-slate-400 md:grid-cols-3">
          {OFFICES.map((o) => (
            <address key={o.key} className="not-italic leading-relaxed">
              <span className="mb-1 block font-semibold uppercase tracking-wider text-slate-300">{o.label}</span>
              {o.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName} · CIN {COMPANY.cin} · GSTIN {COMPANY.gstin}
          </p>
          <nav className="flex gap-5" aria-label="Legal">
            <Link to="/privacy-policy" className="hover:text-white">Privacy</Link>
            <Link to="/refund-policy" className="hover:text-white">Refunds</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

type FooterLink = { to: string; label: string; hash?: string };

function FooterCol({ title, links, className }: { title: string; links: readonly FooterLink[]; className?: string }) {
  return (
    <div className={className}>
      <h3 className="mb-4 text-sm font-semibold text-white" style={{ color: "#fff" }}>{title}</h3>
      <ul className="space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} hash={l.hash} className="hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
