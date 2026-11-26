"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { TeluguText } from "@/components/shared/TeluguText";
import { sacredBeginningConfig } from "@/config/sacred-beginning";

export function SacredHeading() {
  const { copy } = sacredBeginningConfig;

  return (
    <header className="mx-auto max-w-md px-2 text-center">
      <FadeIn>
        <div className="sacred-inscription">
          <TeluguText
            as="h2"
            variant="heading"
            className="text-[clamp(1.65rem,6vw,2.15rem)] leading-tight text-[var(--color-royal-kumkum)]"
          >
            {copy.teluguHeading}
          </TeluguText>
          <p
            className="mt-2 text-[clamp(1.3rem,4.8vw,1.7rem)] leading-snug"
            style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "#591c26" }}
          >
            {copy.englishTitle}
          </p>
        </div>
      </FadeIn>
    </header>
  );
}
