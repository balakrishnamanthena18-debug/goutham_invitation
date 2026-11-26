"use client";

import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const EMBERS = [
  { left: "42%", delay: 0, x: 8 },
  { left: "48%", delay: 0.7, x: -6 },
  { left: "54%", delay: 1.3, x: 10 },
  { left: "46%", delay: 2.1, x: -4 },
  { left: "51%", delay: 2.8, x: 5 },
];

export function EmberDrift() {
  const reduce = useSafeReducedMotion();
  if (reduce) return null;

  return (
    <div className="illu-layer illu-layer--embers" aria-hidden>
      {EMBERS.map((e, i) => (
        <motion.span
          key={i}
          className="illu-ember"
          style={{ left: e.left }}
          initial={{ y: "72%", opacity: 0 }}
          animate={{
            y: ["72%", "18%"],
            opacity: [0, 0.8, 0],
            x: [0, e.x, e.x * 1.4],
          }}
          transition={{
            duration: 3.8 + i * 0.25,
            delay: e.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
