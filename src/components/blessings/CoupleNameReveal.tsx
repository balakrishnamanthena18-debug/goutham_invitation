"use client";

import { motion } from "motion/react";
import { blessingsConfig } from "@/config/blessings";
import { weddingConfig } from "@/config/wedding";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function CoupleNameReveal({
  active,
  delay = 1.6,
}: {
  active: boolean;
  delay?: number;
}) {
  const reduce = useSafeReducedMotion();
  const { groom, bride } = weddingConfig.couple;
  const duration = reduce ? 0.25 : blessingsConfig.timing.names;
  const step = reduce ? 0 : 0.18;

  const nameClass =
    "type-couple block overflow-visible py-[0.08em] leading-[1.14] text-[clamp(2.55rem,11.5vw,3.85rem)] text-[var(--color-royal-kumkum)]";

  return (
    <div className="mx-auto flex max-w-[22rem] flex-col items-center px-4 text-center">
      <motion.p
        className={nameClass}
        initial={{ opacity: 0, y: reduce ? 0 : 12 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 12 }}
        transition={{ duration, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {groom.firstName.en}
      </motion.p>

      <motion.span
        className="type-editorial mt-1 text-[clamp(1.35rem,4vw,1.75rem)] text-[var(--color-dark-gold)]"
        aria-hidden
        initial={{ opacity: 0, y: reduce ? 0 : 6 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 6 }}
        transition={{
          duration: duration * 0.8,
          delay: reduce ? 0 : delay + step,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        &amp;
      </motion.span>

      <motion.p
        className={`${nameClass} mt-1`}
        initial={{ opacity: 0, y: reduce ? 0 : 12 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 12 }}
        transition={{
          duration,
          delay: reduce ? 0 : delay + step * 2,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {bride.firstName.en}
      </motion.p>
    </div>
  );
}
