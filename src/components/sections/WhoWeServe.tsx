"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FaOm } from "react-icons/fa";
import {
  GiLotus,
  GiIndiaGate,
  GiPrayerBeads,
  GiFlowers,
  GiTempleGate,
  GiWaterDrop,
  GiScrollUnfurled,
  GiFamilyHouse,
  GiMountainRoad,
} from "react-icons/gi";
import { communities, type Community } from "@/lib/data";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";

const iconMap: Record<Community["icon"], IconType> = {
  om: FaOm,
  lotus: GiLotus,
  khanda: GiPrayerBeads,
  jain: GiFlowers,
  gujarati: GiTempleGate,
  northIndian: GiIndiaGate,
  southIndian: GiWaterDrop,
  tamil: GiScrollUnfurled,
  sriLankan: GiFamilyHouse,
  nepali: GiMountainRoad,
};

export default function WhoWeServe() {
  return (
    <section id="who-we-serve" className="relative py-24 sm:py-32 bg-navy overflow-hidden">
      <div className="absolute inset-0 bg-noise" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="Every Community, Honoured"
          title="Who We Serve"
          description="Whatever your community or tradition, our team understands the customs, language and rituals that matter most to your family."
        />

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {communities.map((c, i) => {
            const Icon = iconMap[c.icon];
            return (
              <FadeIn key={c.name} delay={i * 0.05} y={20}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative h-full rounded-2xl border border-gold/25 bg-white/[0.04] p-5 sm:p-6 text-center hover:border-gold/60 hover:bg-white/[0.07] transition-colors"
                >
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_30px_rgba(201,168,76,0.25)]" />
                  <div className="relative flex flex-col items-center gap-3">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold-light text-2xl group-hover:bg-gold/20 group-hover:scale-110 transition-all duration-300">
                      <Icon />
                    </span>
                    <p className="font-serif text-lg text-white">{c.name}</p>
                    <p className="text-xs text-white/55 leading-relaxed">{c.blurb}</p>
                  </div>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
