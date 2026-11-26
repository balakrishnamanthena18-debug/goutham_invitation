"use client";

import { motion } from "motion/react";
import { TeluguText } from "@/components/shared/TeluguText";
import { blessingsConfig } from "@/config/blessings";
import { weddingConfig } from "@/config/wedding";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export function WeddingAnnouncement({
  active,
  delay = 2.5,
}: {
  active: boolean;
  delay?: number;
}) {
  const reduce = useSafeReducedMotion();
  const { copy, timing } = blessingsConfig;
  const duration = reduce ? 0.2 : timing.announcement;
  const ancestral = weddingConfig.ancestralBlessings;
  const showAncestral =
    blessingsConfig.copy.showAncestralBlessing && Boolean(ancestral?.en);

  return (
    <motion.div
      className="mx-auto flex max-w-[20rem] flex-col items-center px-4 text-center"
      initial={{ opacity: 0, y: reduce ? 0 : 10 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 10 }}
      transition={{ duration, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex w-36 items-center gap-2" aria-hidden>
        <span className="h-px flex-1 bg-[color-mix(in_srgb,var(--color-antique-gold)_55%,transparent)]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-antique-gold)]" />
        <span className="h-px flex-1 bg-[color-mix(in_srgb,var(--color-antique-gold)_55%,transparent)]" />
      </div>

      <TeluguText
        as="h3"
        variant="heading"
        className="mt-3.5 text-[clamp(1.45rem,5vw,1.85rem)] font-semibold text-[var(--color-royal-kumkum)]"
      >
        {copy.weddingTe}
      </TeluguText>

      {showAncestral && ancestral ? (
        <div className="mt-3 max-w-[18rem]">
          <p className="text-[0.78rem] leading-relaxed tracking-[0.02em] text-[var(--color-rosewood)]">
            {ancestral.en}
          </p>
          {ancestral.te ? (
            <TeluguText
              as="p"
              variant="body"
              className="mt-1.5 text-[0.8rem] leading-relaxed text-[var(--color-rosewood)]"
            >
              {ancestral.te}
            </TeluguText>
          ) : null}
        </div>
      ) : null}
    </motion.div>
  );
}
