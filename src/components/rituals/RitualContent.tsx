"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { TeluguText } from "@/components/shared/TeluguText";
import type { RitualDefinition } from "@/config/wedding-rituals";

export function RitualContent({
  ritual,
  index,
  total,
}: {
  ritual: RitualDefinition;
  index: number;
  total: number;
}) {
  return (
    <div className="mx-auto max-w-md px-2 text-center">
      <FadeIn>
        <p className="type-eyebrow tracking-[0.26em] text-[var(--color-dark-gold)]">
          RITUAL {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
      </FadeIn>

      <FadeIn delay={0.08}>
        <TeluguText
          as="h3"
          variant="heading"
          className="mt-3 text-[clamp(1.65rem,6vw,2.15rem)] leading-tight text-[var(--color-royal-kumkum)]"
        >
          {ritual.teluguTitle}
        </TeluguText>
      </FadeIn>

      <FadeIn delay={0.12}>
        <p
          className="mt-1 text-[clamp(1.35rem,4.8vw,1.75rem)] italic text-[var(--color-royal-kumkum)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {ritual.englishTitle}
        </p>
      </FadeIn>

      <FadeIn delay={0.16}>
        <p className="type-eyebrow mt-3 tracking-[0.22em] text-[var(--color-dark-gold)]">
          {ritual.subtitle}
        </p>
      </FadeIn>

      <FadeIn delay={0.2}>
        <p className="type-editorial mt-3 text-[var(--color-rosewood)]">
          {ritual.descriptionEn}
        </p>
      </FadeIn>

      {ritual.descriptionTe ? (
        <FadeIn delay={0.24}>
          <TeluguText
            as="p"
            variant="body"
            className="mt-2 text-[var(--color-rosewood)]"
          >
            {ritual.descriptionTe}
          </TeluguText>
        </FadeIn>
      ) : null}
    </div>
  );
}
