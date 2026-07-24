import { Phone } from "lucide-react";
import { BRAND } from "@/lib/data";

const quickLinks = [
  { href: "#about", label: "About Jainesh" },
  { href: "#who-we-serve", label: "Who We Serve" },
  { href: "#services", label: "Our Services" },
  { href: "#same-day-ashes", label: "Same Day Ashes" },
  { href: "#repatriation", label: "Repatriation" },
  { href: "#reviews", label: "Reviews" },
  { href: "#process", label: "Our Process" },
];

const formLinks = [
  { href: "/forms/authority-to-act.pdf", label: "Authority to Act" },
  { href: "/forms/cremation-application.pdf", label: "Cremation Application" },
  { href: "/forms/death-certificate-request.pdf", label: "Death Certificate Request" },
];

export default function Footer() {
  return (
    <footer className="relative bg-navy-dark border-t border-gold/20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <p className="font-serif text-2xl text-white">Agnee</p>
          <p className="text-xs uppercase tracking-[0.2em] text-gold-light mt-1">
            Funeral Services
          </p>
          <p className="mt-4 text-sm text-white/55 leading-relaxed max-w-xs">
            Compassionate cremation funerals for Indian, Hindu, Fiji Indian,
            Sikh, Jain, Tamil and Sri Lankan families, {BRAND.location}.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-gold-light uppercase tracking-wide mb-4">
            Quick Links
          </p>
          <ul className="flex flex-col gap-2.5">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-white/60 hover:text-gold-light transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-gold-light uppercase tracking-wide mb-4">
            Forms
          </p>
          <ul className="flex flex-col gap-2.5">
            {formLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} download className="text-sm text-white/60 hover:text-gold-light transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-gold-light uppercase tracking-wide mb-4">
            Contact
          </p>
          <a
            href={BRAND.phoneHref}
            className="inline-flex items-center gap-2 text-white/85 hover:text-gold-light transition-colors font-serif text-xl"
          >
            <Phone size={16} className="text-gold-light" />
            {BRAND.phone}
          </a>
          <p className="mt-3 text-sm text-white/55">{BRAND.location}</p>
          <p className="mt-1 text-sm text-white/55">Available 24/7</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>&copy; 2024 Agnee Funeral Services. All rights reserved.</p>
          <p>Jainesh Jogia &mdash; Funeral Director &amp; JP</p>
        </div>
      </div>
    </footer>
  );
}
