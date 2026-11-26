"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { animationDurations, animationEasing, reducedMotion } from "@/config/animations";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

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
      initial={reduce ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.35 }}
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
