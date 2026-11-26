"use client";

import { motion } from "motion/react";
import { illustratedOverlayAssets } from "@/config/illustrated-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const PETALS = [
  { left: "6%", delay: 0, dur: 10.5, size: 18, src: "petal" as const },
  { left: "18%", delay: 1.2, dur: 12, size: 14, src: "petalAlt" as const },
  { left: "34%", delay: 0.4, dur: 11, size: 20, src: "petal" as const },
  { left: "52%", delay: 2, dur: 13, size: 16, src: "petalAlt" as const },
  { left: "68%", delay: 0.8, dur: 10.8, size: 15, src: "petal" as const },
  { left: "82%", delay: 1.6, dur: 12.4, size: 17, src: "petalAlt" as const },
  { left: "92%", delay: 2.4, dur: 11.6, size: 13, src: "petal" as const },
];

export function IllustratedPetals({
  density = "normal",
  startDelay = 0,
}: {
  density?: "soft" | "normal";
  /** Seconds before petals begin (Couple Reveal beat: ~1s). */
  startDelay?: number;
}) {
  const reduce = useSafeReducedMotion();
  const list = density === "soft" ? PETALS.slice(0, 4) : PETALS.slice(0, 5);
  if (reduce) return null;

  return (
    <div className="illu-layer illu-layer--petals" aria-hidden>
      {list.map((p, i) => (
        <motion.img
          key={i}
          src={illustratedOverlayAssets[p.src]}
          alt=""
          className="illu-petal"
          style={{ left: p.left, width: p.size, height: "auto" }}
          initial={{ y: "-12%", opacity: 0, rotate: -20 }}
          animate={{
            y: "112vh",
            opacity: [0, 0.7, 0.65, 0],
            rotate: 140,
            x: [0, 12, -8, 18],
          }}
          transition={{
            duration: p.dur,
            delay: startDelay + p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          decoding="async"
          draggable={false}
        />
      ))}
    </div>
  );
}
