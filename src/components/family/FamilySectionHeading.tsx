"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { TeluguText } from "@/components/shared/TeluguText";
import { familyConfig } from "@/config/family";

export function FamilySectionHeading() {
  const { copy } = familyConfig;

  return (
    <header className="mx-auto max-w-md px-2 text-center">
      <FadeIn>
        <TeluguText
          as="p"
          variant="heading"
          className="text-[clamp(1.35rem,4.8vw,1.7rem)] text-[var(--color-royal-kumkum)]"
        >
          {copy.teluguHeading}
        </TeluguText>
      </FadeIn>

      <FadeIn delay={0.06}>
        <h2
          className="mt-2 text-[clamp(1.45rem,5vw,1.85rem)] leading-snug"
          style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "#591c26" }}
        >
          Two Families, One Sacred Bond
        </h2>
      </FadeIn>

      <div className="family-arch-ornament mt-3.5" aria-hidden>
        <span />
      </div>
    </header>
  );
}
