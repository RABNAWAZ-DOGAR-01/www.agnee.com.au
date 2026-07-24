"use client";

import { motion } from "framer-motion";
import GoldDivider from "./GoldDivider";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div className={isCenter ? "text-center mx-auto max-w-2xl" : "text-left"}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`uppercase tracking-[0.25em] text-xs sm:text-sm font-medium mb-3 ${
            light ? "text-gold-light" : "text-gold-dark"
          }`}
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className={`font-serif text-balance text-3xl sm:text-4xl md:text-5xl font-semibold ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </motion.h2>
      <div className={isCenter ? "flex justify-center" : ""}>
        <GoldDivider light={light} />
      </div>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            light ? "text-white/75" : "text-navy/70"
          }`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
