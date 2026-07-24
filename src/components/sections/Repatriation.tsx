"use client";

import { motion } from "framer-motion";
import { Globe2, PlaneTakeoff } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";

const destinations = [
  { name: "India", cx: 640, cy: 150 },
  { name: "Fiji", cx: 760, cy: 260 },
  { name: "Worldwide", cx: 120, cy: 90 },
];

const sydney = { cx: 700, cy: 320 };

function GlobeRoutes() {
  return (
    <svg viewBox="0 0 800 380" className="w-full h-auto">
      <g stroke="#c9a84c" strokeOpacity="0.25">
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`v${i}`} x1={(i * 800) / 9} y1="0" x2={(i * 800) / 9} y2="380" strokeWidth="1" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={(i * 380) / 5} x2="800" y2={(i * 380) / 5} strokeWidth="1" />
        ))}
      </g>

      {destinations.map((d, i) => (
        <motion.path
          key={d.name}
          d={`M ${sydney.cx} ${sydney.cy} Q ${(sydney.cx + d.cx) / 2} ${Math.min(sydney.cy, d.cy) - 60} ${d.cx} ${d.cy}`}
          fill="none"
          stroke="#c9a84c"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.9 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: i * 0.3, ease: "easeInOut" }}
        />
      ))}

      {destinations.map((d, i) => (
        <g key={d.name}>
          <motion.circle
            cx={d.cx}
            cy={d.cy}
            r="6"
            fill="#c9a84c"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 + i * 0.3, duration: 0.4 }}
          />
          <motion.circle
            cx={d.cx}
            cy={d.cy}
            r="6"
            fill="none"
            stroke="#c9a84c"
            initial={{ scale: 0.6, opacity: 0.8 }}
            animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 + i * 0.3, ease: "easeOut" }}
          />
          <text
            x={d.cx}
            y={d.cy - 14}
            textAnchor="middle"
            fill="#faf7f0"
            fontSize="15"
            className="font-serif"
          >
            {d.name}
          </text>
        </g>
      ))}

      <circle cx={sydney.cx} cy={sydney.cy} r="7" fill="#faf7f0" />
      <text
        x={sydney.cx}
        y={sydney.cy + 22}
        textAnchor="middle"
        fill="#faf7f0"
        fontSize="15"
        className="font-serif"
      >
        Sydney
      </text>
    </svg>
  );
}

export default function Repatriation() {
  return (
    <section id="repatriation" className="relative py-24 sm:py-32 bg-navy overflow-hidden">
      <motion.div
        className="absolute right-[-120px] top-1/2 -translate-y-1/2 text-gold/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      >
        <Globe2 size={480} strokeWidth={0.6} />
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHeading
            light
            align="left"
            eyebrow="Bringing Loved Ones Home"
            title="Repatriation Services"
            description="We understand that many families need to return a loved one — or their ashes — to India, Fiji, or elsewhere in the world. Agnee manages the full process, including international documentation, airline coordination and customs requirements."
          />
          <FadeIn delay={0.2} className="mt-8 flex items-center gap-3 text-gold-light">
            <PlaneTakeoff size={22} />
            <p className="text-sm font-medium">
              Full coordination for India, Fiji &amp; worldwide destinations
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.15}>
          <GlobeRoutes />
        </FadeIn>
      </div>
    </section>
  );
}
