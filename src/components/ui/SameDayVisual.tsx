"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";

export default function SameDayVisual() {
  return (
    <div className="relative mx-auto flex h-56 w-56 sm:h-64 sm:w-64 items-center justify-center">
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "conic-gradient(from 0deg, #a3852f, #e0c777, #a3852f)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute inset-[6px] rounded-full bg-cream" />

      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute inset-0 rounded-full border-2 border-gold/50"
          animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            delay: i * 0.8,
            ease: "easeOut",
          }}
        />
      ))}

      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-navy text-gold-light shadow-lg"
      >
        <Flame size={40} />
      </motion.div>
    </div>
  );
}
