"use client";

import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeading from "../ui/SectionHeading";

function TestimonialCard({
  name,
  date,
  rating,
  text,
}: {
  name: string;
  date: string;
  rating: number;
  text: string;
}) {
  return (
    <div className="w-[320px] sm:w-[380px] shrink-0 rounded-2xl border border-gold/30 bg-navy-light/60 p-6 flex flex-col gap-4">
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? "fill-gold text-gold" : "text-white/20"}
          />
        ))}
      </div>
      <p className="text-white/80 text-sm leading-relaxed">&ldquo;{text}&rdquo;</p>
      <div className="mt-auto pt-2 border-t border-white/10">
        <p className="font-serif text-lg text-white">{name}</p>
        <p className="text-xs text-white/45">{date}</p>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const row1 = testimonials.slice(0, Math.ceil(testimonials.length / 2));
  const row2 = testimonials.slice(Math.ceil(testimonials.length / 2));

  return (
    <section id="reviews" className="relative py-24 sm:py-32 bg-navy-dark overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="Trusted by Families Across Sydney"
          title="What Families Say"
          description="Real words from families we've had the honour of supporting."
        />
      </div>

      <div className="mt-16 flex flex-col gap-6">
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-navy-dark to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-navy-dark to-transparent z-10" />
          <div className="flex gap-6 w-max animate-marquee">
            {[...row1, ...row1].map((t, i) => (
              <TestimonialCard key={`${t.name}-${i}`} {...t} />
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-navy-dark to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-navy-dark to-transparent z-10" />
          <div
            className="flex gap-6 w-max animate-marquee"
            style={{ animationDirection: "reverse", animationDuration: "70s" }}
          >
            {[...row2, ...row2].map((t, i) => (
              <TestimonialCard key={`${t.name}-${i}`} {...t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
