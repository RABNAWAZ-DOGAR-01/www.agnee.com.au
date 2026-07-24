"use client";

import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

const forms = [
  {
    title: "Authority to Act",
    description: "Authorise Agnee Funeral Services to act on behalf of the family.",
    href: "/forms/authority-to-act.pdf",
  },
  {
    title: "Cremation Application",
    description: "The formal application required to proceed with cremation.",
    href: "/forms/cremation-application.pdf",
  },
  {
    title: "Death Certificate Request",
    description: "Application form for obtaining the official death certificate.",
    href: "/forms/death-certificate-request.pdf",
  },
];

export default function FormsDownload() {
  return (
    <section id="forms" className="relative py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Paperwork, Simplified"
          title="Forms &amp; Documents"
          description="Download the forms you need — we're always on hand to help you complete them."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {forms.map((form, i) => (
            <motion.a
              key={form.title}
              href={form.href}
              download
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col items-start gap-4 rounded-2xl border-2 border-gold/40 p-7 hover:border-gold transition-colors"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold-light">
                <FileText size={22} />
              </span>
              <div>
                <h3 className="font-serif text-xl font-semibold text-navy">{form.title}</h3>
                <p className="mt-1.5 text-sm text-navy/60 leading-relaxed">{form.description}</p>
              </div>
              <span className="mt-2 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-navy group-hover:bg-gold-dark group-hover:text-white transition-colors">
                <Download size={14} />
                Download PDF
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
