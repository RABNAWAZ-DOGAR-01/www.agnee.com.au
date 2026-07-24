"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/lib/data";
import SectionHeading from "../ui/SectionHeading";

export default function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32 bg-cream">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="From the First Call to Final Farewell"
          title="What Happens Next"
          description="A clear, guided path so your family always knows what to expect."
        />

        <div className="relative mt-16 pl-10 sm:pl-14">
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-gold/20" />
          <svg
            className="absolute left-4 sm:left-6 top-2 bottom-2 w-[2px] h-[calc(100%-1rem)]"
            width="2"
            viewBox="0 0 2 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="process-line-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c9a84c" />
                <stop offset="50%" stopColor="#a3852f" />
                <stop offset="100%" stopColor="#c9a84c" />
              </linearGradient>
            </defs>
            <motion.line
              x1="1"
              y1="0"
              x2="1"
              y2="100"
              stroke="url(#process-line-gradient)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />
          </svg>

          <div className="flex flex-col gap-14">
            {processSteps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="relative"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.05, type: "spring" }}
                  className="absolute -left-10 sm:-left-14 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-gold text-navy text-xs font-bold shadow-lg shadow-gold/30"
                >
                  {s.step}
                </motion.span>
                <h3 className="font-serif text-2xl font-semibold text-navy">{s.title}</h3>
                <p className="mt-2 text-navy/65 leading-relaxed max-w-xl">{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
