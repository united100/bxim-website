import { Link } from "@tanstack/react-router";
import { Phone, MapPin, Mail, MessageCircle } from "lucide-react";
import { BximWordmark } from "@/components/BximWordmark";

const services = [
  { to: "/services", label: "All Services" },
  { to: "/iso-audit", label: "ISO Audit Support" },
  { to: "/cloud-security", label: "AWS Cloud Security" },
  { to: "/services", label: "Web App Security" },
  { to: "/services", label: "Infrastructure Review" },
];

const company = [
  { to: "/about", label: "About Us" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
  { to: "/book-consultation", label: "Book Consultation" },
];

export function Footer() {
  return (
    <footer className="border-t border-border mt-0 bg-secondary/55">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex mb-5">
            <BximWordmark height={78} className="w-[140px]" />
          </Link>
          <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
            BXIM Consultancy Private Limited — enterprise cybersecurity advisory,
            ISO 27001 audit support, AWS cloud security review, and web application
            security for modern digital businesses.
          </p>
          <div className="mt-5 space-y-1.5 text-xs text-muted-foreground">
            <p><span className="text-foreground/70 font-medium">CIN:</span> U72900DL2023PTC409614</p>
            <p><span className="text-foreground/70 font-medium">GSTIN:</span> 07AALCB3545M1ZB</p>
          </div>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/918588080901"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-primary/10 border border-primary/25 text-primary text-sm font-semibold hover:bg-primary/15 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Us
          </a>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-xs font-semibold text-foreground mb-5 uppercase tracking-widest">Services</h4>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            {services.map((s) => (
              <li key={s.label}>
                <Link to={s.to} className="hover:text-accent transition-colors">{s.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company + Contact */}
        <div>
          <h4 className="text-xs font-semibold text-foreground mb-5 uppercase tracking-widest">Company</h4>
          <ul className="space-y-2.5 text-sm text-muted-foreground mb-8">
            {company.map((c) => (
              <li key={c.label}>
                <Link to={c.to} className="hover:text-accent transition-colors">{c.label}</Link>
              </li>
            ))}
          </ul>

          <h4 className="text-xs font-semibold text-foreground mb-4 uppercase tracking-widest">Contact</h4>
          <ul className="space-y-2.5 text-xs text-muted-foreground">
            <li className="flex items-start gap-2">
              <Phone className="w-3.5 h-3.5 mt-0.5 text-accent shrink-0" />
              <a href="tel:+918588080901" className="hover:text-accent transition-colors">+91 8588080901</a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="w-3.5 h-3.5 mt-0.5 text-accent shrink-0" />
              <a href="mailto:info@bxim.in" className="hover:text-accent transition-colors">info@bxim.in</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 mt-0.5 text-accent shrink-0" />
              <span>New Delhi, India</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border/40 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} BXIM Consultancy Private Limited. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link to="/refund-policy" className="hover:text-accent transition-colors">Refund Policy</Link>
            <Link to="/terms" className="hover:text-accent transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
