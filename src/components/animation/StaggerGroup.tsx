"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import {
  animationDurations,
  animationEasing,
  animationOffsets,
  animationStagger,
  reducedMotion,
} from "@/config/animations";

export function StaggerGroup({
  children,
  className = "",
}: {
  children: ReactNode[];
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div className={className}>
      {children.map((child, index) => (
        <motion.div
          key={index}
          initial={{
            opacity: 0,
            y: reduce ? 0 : animationOffsets.subtleY,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: reduce ? reducedMotion.duration : animationDurations.decorative,
            delay: reduce ? 0 : index * animationStagger.normal,
            ease: animationEasing.soft,
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
