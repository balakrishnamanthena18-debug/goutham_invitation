"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

/**
 * Couple Reveal name hierarchy (website layer only):
 *   Goutham
 *   &
 *   Madhuri
 *
 * 5s beat: names enter in seconds 2–3 and remain visible.
 */
export function CoupleRevealTitles({
  groom,
  bride,
}: {
  groom: string;
  bride: string;
}) {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.55, once: true });

  const line = (delay: number) =>
    reduce
      ? { initial: false as const, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 18 },
          animate: inView
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 18 },
          transition: {
            duration: 0.9,
            delay,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        };

  return (
    <div className="royal-couple-layout" ref={ref} data-couple-titles>
      <h1
        className="royal-couple-title-safe"
        aria-label={`${groom} and ${bride}`}
      >
        <motion.span
          className="royal-couple-name"
          data-name="groom"
          {...line(2.05)}
        >
          {groom}
        </motion.span>
        <motion.span
          className="royal-couple-amp"
          aria-hidden
          data-name="amp"
          {...line(2.3)}
        >
          &
        </motion.span>
        <motion.span
          className="royal-couple-name"
          data-name="bride"
          {...line(2.55)}
        >
          {bride}
        </motion.span>
      </h1>
    </div>
  );
}
