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
        className="whitespace-normal text-[clamp(0.95rem,3.2vw,1.15rem)] text-[var(--color-royal-kumkum)]"
      >
        {copy.namahaTe}
      </TeluguText>

      <div className="mt-3 space-y-1">
        {copy.invocationLines.map((line) => (
          <p
            key={line}
            className="type-editorial whitespace-nowrap text-[clamp(0.88rem,3vw,1.05rem)] tracking-[0.02em] text-[var(--color-rosewood)]"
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

      <p className="type-caption mt-4 text-[var(--color-muted-brown)]">
        {copy.blessing}
      </p>
    </motion.div>
  );
}
