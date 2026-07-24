"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";
import StatCounter from "../ui/StatCounter";

export default function Stats() {
  return (
    <section className="relative bg-white border-y border-gold/20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="text-center"
          >
            <p className="font-serif text-4xl sm:text-5xl font-bold text-gold-dark">
              <StatCounter value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm sm:text-base text-navy/60">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
