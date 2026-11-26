"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { TeluguText } from "@/components/shared/TeluguText";
import { sacredBeginningConfig } from "@/config/sacred-beginning";

export function SacredHeading() {
  const { copy } = sacredBeginningConfig;

  return (
    <header className="mx-auto max-w-md px-2 text-center">
      <FadeIn>
        <p className="type-eyebrow tracking-[0.3em] text-[var(--color-dark-gold)]">
          {copy.eyebrow}
        </p>
      </FadeIn>

      <FadeIn delay={0.08}>
        <TeluguText
          as="h2"
          variant="heading"
          className="mt-3 text-[clamp(1.85rem,7vw,2.45rem)] leading-tight text-[var(--color-royal-kumkum)]"
        >
          {copy.teluguHeading}
        </TeluguText>
      </FadeIn>

      <FadeIn delay={0.12}>
        <p
          className="mt-2 text-[clamp(1.55rem,5.5vw,2.1rem)] leading-snug text-[var(--color-royal-kumkum)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {copy.englishTitle}
        </p>
      </FadeIn>

      <FadeIn delay={0.16}>
        <GoldDivider
          variant="lotus"
          tone="gold"
          className="mx-auto mt-5 opacity-90"
        />
      </FadeIn>

      <FadeIn delay={0.2}>
        <p className="type-eyebrow mt-5 tracking-[0.28em] text-[var(--color-dark-gold)]">
          {copy.virtues}
        </p>
      </FadeIn>
    </header>
  );
}
