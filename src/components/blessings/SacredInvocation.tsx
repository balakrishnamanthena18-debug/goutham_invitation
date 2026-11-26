"use client";

import { motion } from "motion/react";
import { TeluguText } from "@/components/shared/TeluguText";
import { blessingsConfig } from "@/config/blessings";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function SacredInvocation({
  active,
  delay = 1.0,
}: {
  active: boolean;
  delay?: number;
}) {
  const reduce = useSafeReducedMotion();
  const { copy, timing } = blessingsConfig;
  const duration = reduce ? 0.2 : timing.invocation;

  return (
    <motion.div
      className="mx-auto max-w-[20rem] px-4 text-center"
      initial={{ opacity: 0, y: reduce ? 0 : 8 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 8 }}
      transition={{ duration, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <TeluguText
        as="h2"
        variant="devotional"
        className="whitespace-normal text-[clamp(1.2rem,3.8vw,1.55rem)] text-[var(--color-royal-kumkum)]"
      >
        {copy.namahaTe}
      </TeluguText>

      <div className="mt-3 space-y-1">
        {copy.invocationLines.map((line) => (
          <p
            key={line}
            className="whitespace-nowrap text-[clamp(0.95rem,3.1vw,1.1rem)] tracking-[0.02em] text-[var(--color-rosewood)]"
            style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
          >
            {line}
          </p>
        ))}
      </div>

      {copy.showFullSloka ? (
        <div className="mt-3 space-y-0.5" lang="te">
          {copy.fullSlokaTe.map((line) => (
            <p key={line} className="type-telugu-body text-[var(--color-rosewood)]">
              {line}
            </p>
          ))}
        </div>
      ) : null}
    </motion.div>
  );
}
