"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import {
  animationDurations,
  animationEasing,
  animationOffsets,
  reducedMotion,
} from "@/config/animations";

export function RevealText({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: reduce ? 0 : animationOffsets.editorialY,
      }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{
        duration: reduce ? reducedMotion.duration : animationDurations.editorial,
        delay: reduce ? 0 : delay,
        ease: animationEasing.ceremonial,
      }}
    >
      {children}
    </motion.div>
  );
}
