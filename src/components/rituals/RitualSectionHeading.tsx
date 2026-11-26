"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { TeluguText } from "@/components/shared/TeluguText";
import { weddingRitualsConfig } from "@/config/wedding-rituals";

export function RitualSectionHeading() {
  const { copy, disclaimer } = weddingRitualsConfig;

  return (
    <header className="mx-auto max-w-md px-2 text-center">
      <FadeIn>
        <TeluguText
          as="h2"
          variant="heading"
          className="text-[clamp(1.55rem,5.5vw,2rem)] leading-tight text-[var(--color-royal-kumkum)]"
        >
          {copy.teluguHeading}
        </TeluguText>
      </FadeIn>

      <FadeIn delay={0.06}>
        <p
          className="mt-2 text-[clamp(1.25rem,4.5vw,1.55rem)] leading-snug text-[var(--color-royal-kumkum)]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
        >
          {copy.englishTitle}
        </p>
      </FadeIn>

      <FadeIn delay={0.1}>
        <p className="type-caption mx-auto mt-3 max-w-[20rem] leading-relaxed text-[var(--color-rosewood)]">
          {disclaimer}
        </p>
      </FadeIn>
    </header>
  );
}
