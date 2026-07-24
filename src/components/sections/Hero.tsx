"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Phone } from "lucide-react";
import { BRAND } from "@/lib/data";
import LotusParticles from "../ui/LotusParticles";
import MandalaGlow from "../ui/MandalaGlow";
import GoldDivider from "../ui/GoldDivider";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center overflow-hidden bg-navy pt-24 pb-16"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy to-navy-dark" />
      <div className="absolute inset-0 bg-noise" />
      <MandalaGlow className="absolute -right-40 -top-40 w-[560px] h-[560px] text-gold/40 hidden md:block" />
      <MandalaGlow className="absolute -left-56 bottom-[-200px] w-[560px] h-[560px] text-gold/20 hidden md:block" />
      <LotusParticles />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="uppercase tracking-[0.3em] text-xs sm:text-sm text-gold-light font-medium mb-5"
          >
            Sydney Wide &middot; Available 24/7
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-balance text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.1]"
          >
            Compassionate Indian Funeral Services in Sydney
          </motion.h1>

          <GoldDivider light />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-white/75 text-lg sm:text-xl leading-relaxed max-w-xl"
          >
            Dedicated experts in cremation funerals for Fiji Indians, Hindus,
            Sikhs, Jains, and all Indian communities — guided with dignity,
            tradition and care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={BRAND.phoneHref}
              className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 font-semibold text-navy shadow-lg shadow-gold/20 transition-transform hover:scale-[1.03]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-gold-light group-hover:rotate-12 transition-transform">
                <Phone size={16} />
              </span>
              Call Jainesh Now — {BRAND.phone}
            </a>
            <a
              href="#services"
              className="text-white/80 hover:text-gold-light text-sm font-medium underline underline-offset-4 decoration-gold/40"
            >
              Explore our services
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-3 rounded-[2rem] border border-gold/30" />
          <div className="relative rounded-[1.75rem] overflow-hidden border-2 border-gold/60 shadow-2xl shadow-black/40">
            <Image
              src="/images/jainesh-jogia.png"
              alt="Mr. Jainesh Jogia, Funeral Director & JP"
              width={520}
              height={640}
              priority
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/95 to-transparent p-5 pt-10">
              <p className="font-serif text-lg text-white">Jainesh Jogia</p>
              <p className="text-xs uppercase tracking-widest text-gold-light">
                Funeral Director &amp; JP
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
      >
        <span className="text-[11px] uppercase tracking-[0.25em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-[1px] bg-gradient-to-b from-gold-light to-transparent"
        />
      </motion.div>
    </section>
  );
}
