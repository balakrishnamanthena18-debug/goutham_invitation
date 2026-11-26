"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { TeluguText } from "@/components/shared/TeluguText";
import { weddingRitualsConfig } from "@/config/wedding-rituals";

export function RitualTransition() {
  const { copy, venueBoundaryId } = weddingRitualsConfig;

  return (
    <div className="mx-auto mt-12 max-w-md px-2 pb-4 text-center">
      <FadeIn>
        <GoldDivider variant="lotus" tone="gold" className="mx-auto opacity-85" />
      </FadeIn>
      {copy.showVenueNavigation ? (
        <FadeIn delay={0.08}>
          <a
            href={`#${venueBoundaryId}`}
            className="ritual-cue-link mt-6 inline-flex flex-col items-center gap-1"
          >
            <span className="type-caption tracking-[0.2em] text-[var(--color-muted-brown)]">
              {copy.venueCueEn}
            </span>
            <TeluguText
              as="span"
              variant="body"
              className="text-[var(--color-rosewood)] opacity-85"
            >
              {copy.venueCueTe}
            </TeluguText>
          </a>
        </FadeIn>
      ) : (
        <>
          <FadeIn delay={0.08}>
            <p className="type-caption mt-6 tracking-[0.2em] text-[var(--color-muted-brown)]">
              {copy.venueCueEn}
            </p>
          </FadeIn>
          <FadeIn delay={0.12}>
            <TeluguText
              as="p"
              variant="body"
              className="mt-1 text-[var(--color-rosewood)] opacity-85"
            >
              {copy.venueCueTe}
            </TeluguText>
          </FadeIn>
        </>
      )}
    </div>
  );
}
