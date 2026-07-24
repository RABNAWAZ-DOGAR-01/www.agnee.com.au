"use client";

import { motion } from "framer-motion";
import {
  Shirt,
  CalendarCheck,
  Flower2,
  BookOpenText,
  Flame,
  FileText,
  Timer,
  Plane,
} from "lucide-react";
import { services } from "@/lib/data";
import SectionHeading from "../ui/SectionHeading";

const icons = [Shirt, CalendarCheck, Flower2, BookOpenText, Flame, FileText, Timer, Plane];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32 bg-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Complete, Compassionate Care"
          title="Our Services"
          description="Every service you and your family may need, handled by one dedicated team from start to finish."
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.map((service, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={service.title}
                variants={item}
                whileHover={{ y: -6, boxShadow: "0 20px 40px -20px rgba(201,168,76,0.35)" }}
                className="shine-card relative rounded-2xl border-2 border-gold/40 bg-white p-6 flex flex-col gap-4 transition-colors hover:border-gold"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold-light">
                  <Icon size={22} />
                </span>
                <h3 className="font-serif text-xl font-semibold text-navy">
                  {service.title}
                </h3>
                <p className="text-sm text-navy/65 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
