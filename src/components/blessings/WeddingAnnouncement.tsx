"use client";

import { motion } from "motion/react";
import { GoldDivider } from "@/components/shared/GoldDivider";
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
      <GoldDivider variant="lotus" tone="gold" className="opacity-90" />

      <TeluguText
        as="h3"
        variant="heading"
        className="mt-3.5 text-[clamp(1.7rem,6vw,2.35rem)] font-semibold text-[var(--color-royal-kumkum)]"
      >
        {copy.weddingTe}
      </TeluguText>

      <p className="type-eyebrow mt-2 tracking-[0.28em] text-[var(--color-dark-gold)]">
        {copy.weddingEn}
      </p>

      <p className="type-caption mt-3 text-[var(--color-muted-brown)]">
        {copy.supportingLine}
      </p>

      {showAncestral && ancestral ? (
        <div className="mt-4 max-w-[18rem]">
          <p className="type-caption text-[0.68rem] leading-relaxed tracking-[0.04em] text-[var(--color-muted-brown)]">
            {ancestral.en}
          </p>
          {ancestral.te ? (
            <TeluguText
              as="p"
              variant="body"
              className="mt-1.5 text-[0.78rem] leading-relaxed text-[var(--color-rosewood)] opacity-90"
            >
              {ancestral.te}
            </TeluguText>
          ) : null}
        </div>
      ) : null}
    </motion.div>
  );
}
