"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { TeluguText } from "@/components/shared/TeluguText";
import type { RitualDefinition } from "@/config/wedding-rituals";

export function RitualContent({
  ritual,
}: {
  ritual: RitualDefinition;
  index?: number;
  total?: number;
}) {
  return (
    <div className="mx-auto max-w-md px-2 text-center">
      <FadeIn>
        <TeluguText
          as="h3"
          variant="heading"
          className="text-[clamp(1.45rem,5vw,1.85rem)] leading-tight text-[var(--color-royal-kumkum)]"
        >
          {ritual.teluguTitle}
        </TeluguText>
      </FadeIn>

      <FadeIn delay={0.06}>
        <p
          className="mt-1 text-[clamp(1.15rem,4vw,1.4rem)] text-[var(--color-royal-kumkum)]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
        >
          {ritual.englishTitle}
        </p>
      </FadeIn>

      <FadeIn delay={0.1}>
        <p className="type-body mt-3 text-[var(--type-body)] leading-relaxed text-[var(--color-rosewood)]">
          {ritual.descriptionEn}
        </p>
      </FadeIn>
    </div>
  );
}
