"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { TeluguText } from "@/components/shared/TeluguText";
import { weddingConfig } from "@/config/wedding";
import { weddingVenueConfig } from "@/config/wedding-venue";

export function VenueHeading() {
  const { copy } = weddingVenueConfig;
  const invocation = weddingConfig.auspiciousInvocation;

  return (
    <header className="mx-auto max-w-md px-2 text-center">
      {invocation ? (
        <FadeIn>
          <div className="mb-5 space-y-0.5" lang="te">
            {invocation.te.map((line) => (
              <p
                key={line}
                className="text-[clamp(0.95rem,3.4vw,1.15rem)] leading-snug text-[var(--color-dark-gold)]"
                style={{ fontFamily: "var(--font-telugu)" }}
              >
                {line}
              </p>
            ))}
          </div>
        </FadeIn>
      ) : null}

      <FadeIn delay={0.06}>
        <p className="type-eyebrow tracking-[0.28em] text-[var(--color-dark-gold)]">
          {copy.eyebrow}
        </p>
      </FadeIn>

      <FadeIn delay={0.1}>
        <TeluguText
          as="h2"
          variant="heading"
          className="mt-3 text-[clamp(1.75rem,6.5vw,2.35rem)] leading-tight text-[var(--color-royal-kumkum)]"
        >
          {copy.teluguHeading}
        </TeluguText>
      </FadeIn>

      <FadeIn delay={0.14}>
        <p
          className="mt-2 text-[clamp(1.45rem,5vw,1.95rem)] italic leading-snug text-[var(--color-royal-kumkum)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {copy.englishTitle}
        </p>
      </FadeIn>

      <FadeIn delay={0.18}>
        <GoldDivider
          variant="lotus"
          tone="gold"
          className="mx-auto mt-5 opacity-90"
        />
      </FadeIn>
    </header>
  );
}
