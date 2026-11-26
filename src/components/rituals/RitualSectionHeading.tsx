"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { TeluguText } from "@/components/shared/TeluguText";
import { weddingRitualsConfig } from "@/config/wedding-rituals";

export function RitualSectionHeading() {
  const { copy, disclaimer } = weddingRitualsConfig;

  return (
    <header className="mx-auto max-w-md px-2 text-center">
      <FadeIn>
        <p className="type-eyebrow tracking-[0.28em] text-[var(--color-dark-gold)]">
          {copy.eyebrow}
        </p>
      </FadeIn>

      <FadeIn delay={0.08}>
        <TeluguText
          as="h2"
          variant="heading"
          className="mt-3 text-[clamp(1.75rem,6.5vw,2.35rem)] leading-tight text-[var(--color-royal-kumkum)]"
        >
          {copy.teluguHeading}
        </TeluguText>
      </FadeIn>

      <FadeIn delay={0.12}>
        <p
          className="mt-2 text-[clamp(1.45rem,5vw,1.95rem)] italic leading-snug text-[var(--color-royal-kumkum)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {copy.englishTitle}
        </p>
      </FadeIn>

      <FadeIn delay={0.16}>
        <p className="type-editorial mt-3 whitespace-pre-line text-[var(--color-rosewood)]">
          {copy.supporting}
        </p>
      </FadeIn>

      <FadeIn delay={0.2}>
        <GoldDivider
          variant="lotus"
          tone="gold"
          className="mx-auto mt-5 opacity-90"
        />
      </FadeIn>

      <FadeIn delay={0.24}>
        <p className="type-caption mx-auto mt-5 max-w-[22rem] leading-relaxed text-[var(--color-muted-brown)]">
          {disclaimer}
        </p>
      </FadeIn>
    </header>
  );
}
