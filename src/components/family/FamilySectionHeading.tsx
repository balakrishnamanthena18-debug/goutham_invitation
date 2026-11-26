"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { TeluguText } from "@/components/shared/TeluguText";
import { familyConfig } from "@/config/family";

export function FamilySectionHeading() {
  const { copy } = familyConfig;

  return (
    <header className="mx-auto max-w-md px-2 text-center">
      <FadeIn>
        <p className="type-eyebrow tracking-[0.28em] text-[var(--color-dark-gold)]">
          {copy.eyebrow}
        </p>
      </FadeIn>

      <FadeIn delay={0.08}>
        <TeluguText
          as="p"
          variant="heading"
          className="mt-3 text-[clamp(1.35rem,5vw,1.75rem)] text-[var(--color-royal-kumkum)]"
        >
          {copy.teluguHeading}
        </TeluguText>
      </FadeIn>

      <FadeIn delay={0.12}>
        <h2
          className="mt-3 whitespace-pre-line text-[clamp(1.85rem,6.5vw,2.55rem)] leading-tight text-[var(--color-royal-kumkum)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {copy.headline}
        </h2>
      </FadeIn>

      <FadeIn delay={0.16}>
        <p className="type-editorial mt-3 text-[var(--color-rosewood)]">
          {copy.supporting}
        </p>
      </FadeIn>

      <FadeIn delay={0.2}>
        <GoldDivider variant="lotus" tone="gold" className="mx-auto mt-5 opacity-90" />
      </FadeIn>
    </header>
  );
}
