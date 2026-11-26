"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { TeluguText } from "@/components/shared/TeluguText";
import { familyConfig } from "@/config/family";

export function FamilyBlessingMessage() {
  const { copy } = familyConfig;

  return (
    <div className="mx-auto max-w-md px-2 text-center">
      <FadeIn>
        <GoldDivider variant="lotus" tone="gold" className="mx-auto opacity-90" />
      </FadeIn>

      <FadeIn delay={0.08}>
        <div className="mt-5 space-y-1">
          {copy.unionLines.map((line) => (
            <p
              key={line}
              className="text-[clamp(1.15rem,4.2vw,1.45rem)] text-[var(--color-royal-kumkum)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {line}
            </p>
          ))}
        </div>
      </FadeIn>

      <FadeIn delay={0.14}>
        <p className="type-editorial mt-4 text-[var(--color-rosewood)]">
          {copy.unionBlessing}
        </p>
      </FadeIn>

      <FadeIn delay={0.18}>
        <TeluguText
          as="p"
          variant="body"
          className="mt-4 text-[var(--color-rosewood)]"
        >
          {copy.unionTelugu}
        </TeluguText>
      </FadeIn>
    </div>
  );
}
