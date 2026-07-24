"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, Phone, Send } from "lucide-react";
import { BRAND } from "@/lib/data";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";

type Status = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-navy overflow-hidden">
      <div className="absolute inset-0 bg-noise" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14">
        <div>
          <SectionHeading
            light
            align="left"
            eyebrow="We're Here, Any Time"
            title="Get in Touch"
            description="Whether it's the middle of the night or a quiet afternoon, call us directly — Jainesh and the team are ready to help."
          />

          <FadeIn delay={0.15} className="mt-10 flex flex-col gap-5">
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-4 rounded-2xl border border-gold/40 bg-white/5 px-6 py-5 hover:bg-white/10 transition-colors w-fit"
            >
              <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy">
                <motion.span
                  className="absolute inset-0 rounded-full bg-gold"
                  animate={{ scale: [1, 1.9], opacity: [0.55, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                />
                <Phone size={20} className="relative z-10" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-gold-light">Call Anytime</p>
                <motion.p
                  className="font-serif text-2xl text-white"
                  animate={{ opacity: [1, 0.75, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  {BRAND.phone}
                </motion.p>
              </div>
            </a>

            <div className="flex items-center gap-4 text-white/80">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10">
                <Clock size={18} className="text-gold-light" />
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold-light border border-gold/30">
                Available 24 / 7
              </span>
            </div>

            <div className="flex items-center gap-4 text-white/80">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10">
                <MapPin size={18} className="text-gold-light" />
              </span>
              <p>{BRAND.location}</p>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-gold/30 bg-white/[0.04] p-6 sm:p-8 flex flex-col gap-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm text-white/70">Full name</label>
                <input
                  id="name"
                  name="name"
                  required
                  className="rounded-lg bg-white/5 border border-white/15 px-4 py-2.5 text-white placeholder:text-white/30 focus:border-gold focus:outline-none"
                  placeholder="Your name"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-sm text-white/70">Phone number</label>
                <input
                  id="phone"
                  name="phone"
                  required
                  type="tel"
                  className="rounded-lg bg-white/5 border border-white/15 px-4 py-2.5 text-white placeholder:text-white/30 focus:border-gold focus:outline-none"
                  placeholder="04xx xxx xxx"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm text-white/70">Email (optional)</label>
              <input
                id="email"
                name="email"
                type="email"
                className="rounded-lg bg-white/5 border border-white/15 px-4 py-2.5 text-white placeholder:text-white/30 focus:border-gold focus:outline-none"
                placeholder="you@example.com"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-sm text-white/70">How can we help?</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="rounded-lg bg-white/5 border border-white/15 px-4 py-2.5 text-white placeholder:text-white/30 focus:border-gold focus:outline-none resize-none"
                placeholder="Tell us briefly about your family's needs..."
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={status === "submitting"}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-navy disabled:opacity-60"
            >
              <Send size={16} />
              {status === "submitting" ? "Sending..." : "Send Enquiry"}
            </motion.button>

            {status === "success" && (
              <p className="text-sm text-gold-light">
                Thank you — we&rsquo;ve received your enquiry and will call you shortly. For anything urgent, please call {BRAND.phone} directly.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-300">
                Something went wrong sending your message. Please call us directly at {BRAND.phone}.
              </p>
            )}
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
