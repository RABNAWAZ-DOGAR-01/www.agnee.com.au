"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import dynamic from "next/dynamic";
import FadeIn from "../ui/FadeIn";

// Client-only: avoids any possibility of a server/client markup mismatch
// for this purely decorative animation.
const SameDayVisual = dynamic(() => import("../ui/SameDayVisual"), {
  ssr: false,
});

const points = [
  "No extra charge, ever",
  "Ashes returned the same day as cremation",
  "No waiting days for a family already grieving",
  "Handled personally by Jainesh and his team",
];

export default function SameDayAshes() {
  return (
    <section id="same-day-ashes" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gold-dark via-gold to-gold-light" />
      <div className="absolute inset-0 bg-noise opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-center">
        <FadeIn className="mx-auto w-56 sm:w-64">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-full"
          >
            <SameDayVisual />
          </motion.div>
        </FadeIn>

        <div>
          <p className="uppercase tracking-[0.25em] text-xs sm:text-sm font-semibold text-navy/70 mb-3">
            Our Promise to Every Family
          </p>
          <h2 className="font-serif text-balance text-3xl sm:text-4xl md:text-5xl font-bold text-navy leading-tight">
            Guaranteed Same Day Ashes — No Extra Charge
          </h2>
          <p className="mt-5 text-navy/80 text-lg leading-relaxed max-w-xl">
            We understand how important it is, in Hindu and Indian tradition,
            to receive ashes without delay. That&rsquo;s why Agnee guarantees
            same-day return of ashes following cremation — as standard, for
            every family, every time.
          </p>

          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
            {points.map((point, i) => (
              <motion.li
                key={point}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-2.5 text-navy font-medium"
              >
                <CheckCircle2 size={20} className="shrink-0 mt-0.5 text-navy/80" />
                <span>{point}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
