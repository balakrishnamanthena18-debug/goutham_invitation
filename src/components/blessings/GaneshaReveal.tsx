"use client";

/* eslint-disable @next/next/no-img-element */

import { motion } from "motion/react";
import { getAsset } from "@/config/assets";
import { blessingsConfig } from "@/config/blessings";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function GaneshaReveal({
  active,
  delay = 0.5,
}: {
  active: boolean;
  delay?: number;
}) {
  const reduce = useSafeReducedMotion();
  const asset = getAsset(blessingsConfig.assets.ganesha);
  const src = asset?.optimizedPath;
  if (!src) return null;

  const duration = reduce ? 0.2 : blessingsConfig.timing.ganesha;

  return (
    <motion.div
      className="blessings-ganesha mx-auto flex justify-center"
      initial={{ opacity: 0, y: reduce ? 0 : 10 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 10 }}
      transition={{ duration, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <img
        src={src}
        alt={
          asset?.alt ??
          "Seated Lord Ganesha on a lotus pedestal with ceremonial oil lamps"
        }
        className="h-auto w-[clamp(5.6rem,28vw,8.1rem)] object-contain drop-shadow-[0_8px_24px_rgb(73_39_24_/0.18)]"
        width={asset?.width ?? undefined}
        height={asset?.height ?? undefined}
        loading="eager"
        decoding="async"
        draggable={false}
      />
    </motion.div>
  );
}
