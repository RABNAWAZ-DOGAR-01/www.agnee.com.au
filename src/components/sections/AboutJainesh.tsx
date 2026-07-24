"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Clock, Heart } from "lucide-react";
import FadeIn from "../ui/FadeIn";
import SectionHeading from "../ui/SectionHeading";

export default function AboutJainesh() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-cream overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <FadeIn className="relative mx-auto w-full max-w-md order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-gold/20 to-transparent" />
            <div className="relative rounded-[1.75rem] overflow-hidden border-2 border-gold/50 shadow-xl">
              <Image
                src="/images/jainesh-jogia.png"
                alt="Mr. Jainesh Jogia, Funeral Director and Justice of the Peace"
                width={480}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="absolute -bottom-6 -right-4 sm:-right-8 bg-navy text-white rounded-2xl px-5 py-4 shadow-xl border border-gold/40 flex items-center gap-3"
            >
              <Award className="text-gold-light shrink-0" size={26} />
              <div>
                <p className="font-serif text-lg leading-none">JP</p>
                <p className="text-[11px] text-white/70 leading-tight">Justice of the Peace</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -top-5 -left-4 sm:-left-8 bg-white rounded-2xl px-5 py-3 shadow-xl border border-gold/30 flex items-center gap-2"
            >
              <Clock className="text-gold-dark shrink-0" size={20} />
              <p className="text-sm font-semibold text-navy">Available 24/7</p>
            </motion.div>
          </motion.div>
        </FadeIn>

        <div className="order-1 lg:order-2">
          <SectionHeading
            align="left"
            eyebrow="Meet Your Funeral Director"
            title="Jainesh Jogia"
          />
          <FadeIn delay={0.15}>
            <p className="mt-2 text-navy/75 text-lg leading-relaxed">
              For families across Sydney&rsquo;s Indian, Hindu, Fiji Indian, Sikh
              and Jain communities, Jainesh Jogia is a trusted, steady presence
              during life&rsquo;s most difficult moments. As Funeral Director and
              a Justice of the Peace, he brings both deep cultural understanding
              and legal precision to every arrangement he oversees.
            </p>
            <p className="mt-4 text-navy/75 text-lg leading-relaxed">
              Having grown up within the community he serves, Jainesh
              personally visits grieving families at home, listens without
              rushing, and guides every ritual — from pundit arrangements to
              the cremation witness ceremony — with the same care he would
              want for his own family.
            </p>
          </FadeIn>

          <FadeIn delay={0.3} className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 rounded-xl border border-gold/30 bg-white/70 p-4">
              <Heart className="text-gold-dark shrink-0 mt-0.5" size={22} />
              <div>
                <p className="font-semibold text-navy">Personal Involvement</p>
                <p className="text-sm text-navy/60">Jainesh attends every family meeting himself.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-gold/30 bg-white/70 p-4">
              <Award className="text-gold-dark shrink-0 mt-0.5" size={22} />
              <div>
                <p className="font-semibold text-navy">Justice of the Peace</p>
                <p className="text-sm text-navy/60">Legal documentation handled swiftly and correctly.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
