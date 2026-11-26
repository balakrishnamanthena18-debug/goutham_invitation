"use client";

import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function SceneAtmosphere({
  tone = "warm",
}: {
  tone?: "warm" | "sacred" | "fire";
}) {
  const reduce = useSafeReducedMotion();

  return (
    <motion.div
      className={`illu-layer illu-layer--atmosphere illu-atmosphere--${tone}`}
      aria-hidden
      animate={
        reduce
          ? undefined
          : {
              opacity: [0.35, 0.55, 0.4, 0.6, 0.35],
            }
      }
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
