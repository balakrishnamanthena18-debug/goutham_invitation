"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { animationDurations, animationEasing, reducedMotion } from "@/config/animations";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

/**
 * Soft editorial entrance — never dims essential text/artwork.
 * Opacity stays at 1 so content remains readable if intersection stalls.
 */
export function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useSafeReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { y: 12 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduce ? reducedMotion.duration : animationDurations.decorative,
        delay: reduce ? 0 : delay,
        ease: animationEasing.soft,
      }}
    >
      {children}
    </motion.div>
  );
}
