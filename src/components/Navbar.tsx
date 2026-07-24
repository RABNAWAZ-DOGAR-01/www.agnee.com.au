"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { BRAND } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#who-we-serve", label: "Who We Serve" },
  { href: "#services", label: "Services" },
  { href: "#same-day-ashes", label: "Same Day Ashes" },
  { href: "#repatriation", label: "Repatriation" },
  { href: "#reviews", label: "Reviews" },
  { href: "#process", label: "Process" },
  { href: "#forms", label: "Forms" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-navy/95 backdrop-blur-sm shadow-lg shadow-black/20" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between h-18 py-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="font-serif text-2xl font-semibold text-white tracking-wide">
            Agnee
          </span>
          <span className="hidden sm:inline text-xs uppercase tracking-[0.2em] text-gold-light/90">
            Funeral Services
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/80 hover:text-gold-light transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={BRAND.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-gold/60 px-4 py-2 text-sm font-medium text-gold-light hover:bg-gold hover:text-navy transition-colors"
          >
            <Phone size={15} />
            {BRAND.phone}
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-navy border-t border-white/10"
          >
            <nav className="flex flex-col px-6 py-4 gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-white/85 text-base"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={BRAND.phoneHref}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-2.5 text-sm font-semibold text-navy"
              >
                <Phone size={15} />
                Call {BRAND.phone}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
