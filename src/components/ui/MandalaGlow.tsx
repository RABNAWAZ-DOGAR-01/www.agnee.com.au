"use client";

import { motion } from "framer-motion";

export default function MandalaGlow({ className }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 400 400"
      className={className}
      initial={{ rotate: 0, opacity: 0 }}
      animate={{ rotate: 360, opacity: 0.5 }}
      transition={{
        rotate: { duration: 120, repeat: Infinity, ease: "linear" },
        opacity: { duration: 2 },
      }}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.5">
        {Array.from({ length: 16 }, (_, i) => (
          <circle
            key={i}
            cx="200"
            cy="200"
            r={40 + i * 11}
            strokeOpacity={0.35 - i * 0.015}
          />
        ))}
        {Array.from({ length: 24 }, (_, i) => {
          const angle = (i * Math.PI * 2) / 24;
          const x2 = 200 + Math.cos(angle) * 190;
          const y2 = 200 + Math.sin(angle) * 190;
          return (
            <line key={i} x1="200" y1="200" x2={x2} y2={y2} strokeOpacity="0.15" />
          );
        })}
      </g>
    </motion.svg>
  );
}
