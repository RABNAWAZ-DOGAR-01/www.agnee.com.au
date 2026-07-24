import type { CSSProperties } from "react";

type PetalConfig = {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
};

// Fixed, hand-tuned values (no Math.random) so server and client markup
// are identical byte-for-byte — falling motion comes purely from the
// `petal-fall` CSS keyframes in globals.css.
const PETALS: PetalConfig[] = [
  { left: 4, size: 20, duration: 22, delay: -2, drift: 30, opacity: 0.28 },
  { left: 12, size: 16, duration: 26, delay: -14, drift: -20, opacity: 0.18 },
  { left: 20, size: 28, duration: 19, delay: -7, drift: 40, opacity: 0.22 },
  { left: 30, size: 18, duration: 24, delay: -20, drift: -35, opacity: 0.3 },
  { left: 38, size: 24, duration: 21, delay: -4, drift: 25, opacity: 0.16 },
  { left: 47, size: 15, duration: 28, delay: -16, drift: -15, opacity: 0.24 },
  { left: 55, size: 22, duration: 20, delay: -9, drift: 35, opacity: 0.2 },
  { left: 63, size: 19, duration: 25, delay: -22, drift: -30, opacity: 0.27 },
  { left: 71, size: 26, duration: 18, delay: -6, drift: 20, opacity: 0.19 },
  { left: 80, size: 17, duration: 27, delay: -18, drift: -25, opacity: 0.25 },
  { left: 88, size: 23, duration: 23, delay: -11, drift: 32, opacity: 0.21 },
  { left: 94, size: 16, duration: 29, delay: -25, drift: -18, opacity: 0.17 },
  { left: 58, size: 21, duration: 22, delay: -3, drift: -28, opacity: 0.23 },
  { left: 8, size: 25, duration: 26, delay: -13, drift: 22, opacity: 0.2 },
];

function Petal({ style }: { style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" style={style}>
      <path
        d="M20 2C24 10 32 14 32 22C32 30.5 26.6 36 20 38C13.4 36 8 30.5 8 22C8 14 16 10 20 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function LotusParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="absolute top-[-10%] text-gold-light animate-petal-fall"
          style={
            {
              left: `${p.left}%`,
              opacity: p.opacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              "--petal-drift": `${p.drift}px`,
            } as CSSProperties
          }
        >
          <Petal style={{ width: p.size, height: p.size }} />
        </span>
      ))}
    </div>
  );
}
