"use client";

import { motion } from "motion/react";
import { illustratedOverlayAssets } from "@/config/illustrated-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

/**
 * @param mode "full" = top toran + sides; "sides" = corner tassels only (keeps title clear)
 */
export function GarlandSway({ mode = "full" }: { mode?: "full" | "sides" }) {
  const reduce = useSafeReducedMotion();

  return (
    <div
      className={`illu-layer illu-layer--garland illu-layer--garland-${mode}`}
      aria-hidden
    >
      {mode === "full" ? (
        <motion.img
          src={illustratedOverlayAssets.toran}
          alt=""
          className="illu-garland"
          animate={
            reduce
              ? undefined
              : {
                  rotate: [-0.8, 0.9, -0.6, 0.7, -0.8],
                  y: [0, 3, 1, 4, 0],
                }
          }
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          decoding="async"
          draggable={false}
        />
      ) : null}
      <motion.img
        src={illustratedOverlayAssets.tasselGarlands}
        alt=""
        className="illu-garland-side illu-garland-side--left"
        animate={reduce ? undefined : { rotate: [-1.4, 1.6, -1.4] }}
        transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
        decoding="async"
        draggable={false}
      />
      <motion.img
        src={illustratedOverlayAssets.tasselGarlands}
        alt=""
        className="illu-garland-side illu-garland-side--right"
        animate={reduce ? undefined : { rotate: [1.4, -1.6, 1.4] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.35,
        }}
        decoding="async"
        draggable={false}
      />
    </div>
  );
}
