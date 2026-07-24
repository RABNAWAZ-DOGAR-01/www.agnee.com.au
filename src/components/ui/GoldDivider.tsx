"use client";

import { motion } from "framer-motion";

export default function GoldDivider({ light = false }: { light?: boolean }) {
  return (
    <motion.div
      initial={{ width: 0, opacity: 0 }}
      whileInView={{ width: 96, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      className="relative h-[3px] my-5 rounded-full overflow-hidden"
    >
      <div
        className={`absolute inset-0 ${
          light
            ? "bg-gradient-to-r from-transparent via-gold-light to-transparent"
            : "gold-shimmer"
        }`}
      />
    </motion.div>
  );
}
