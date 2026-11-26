"use client";

import { motion } from "motion/react";
import { illustratedOverlayAssets } from "@/config/illustrated-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function DeepamFlames({
  positions = "corners",
}: {
  positions?: "corners" | "altar";
}) {
  const reduce = useSafeReducedMotion();
  const spots =
    positions === "altar"
      ? [
          { className: "illu-flame--altar-a" },
          { className: "illu-flame--altar-b" },
        ]
      : [
          { className: "illu-flame--left" },
          { className: "illu-flame--right" },
        ];

  return (
    <div className="illu-layer illu-layer--flames" aria-hidden>
      {spots.map((s, i) => (
        <motion.img
          key={i}
          src={illustratedOverlayAssets.flame}
          alt=""
          className={`illu-flame ${s.className}`}
          animate={
            reduce
              ? undefined
              : {
                  scaleY: [1, 1.18, 0.92, 1.1, 1],
                  scaleX: [1, 0.9, 1.08, 0.95, 1],
                  opacity: [0.55, 0.85, 0.65, 0.9, 0.55],
                }
          }
          transition={{
            duration: 1.15 + i * 0.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.25,
          }}
          decoding="async"
          draggable={false}
        />
      ))}
    </div>
  );
}
