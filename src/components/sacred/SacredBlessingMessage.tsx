"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { TeluguText } from "@/components/shared/TeluguText";
import { sacredBeginningConfig } from "@/config/sacred-beginning";

export function SacredBlessingMessage() {
  const { copy } = sacredBeginningConfig;

  return (
    <div className="mx-auto max-w-md px-2 text-center">
      <FadeIn delay={0.08}>
        <p
          className="whitespace-pre-line text-[clamp(1.15rem,4.2vw,1.45rem)] leading-relaxed text-[var(--color-royal-kumkum)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {copy.message}
        </p>
      </FadeIn>

      <FadeIn delay={0.14}>
        <TeluguText
          as="p"
          variant="body"
          className="mt-4 text-[var(--color-rosewood)]"
        >
          {copy.messageTe}
        </TeluguText>
      </FadeIn>

      <FadeIn delay={0.18}>
        <GoldDivider
          variant="lotus"
          tone="gold"
          className="mx-auto mt-8 opacity-85"
        />
      </FadeIn>

      <FadeIn delay={0.22}>
        {copy.showTraditionsNavigation ? (
          <a
            href={`#${sacredBeginningConfig.traditionsBoundaryId}`}
            className="ritual-cue-link mt-6 inline-block"
          >
            <span className="type-caption tracking-[0.2em] text-[var(--color-dark-gold)]">
              {copy.traditionsCueEn}
            </span>
            <TeluguText
              as="span"
              variant="body"
              className="mt-1 block text-[var(--color-rosewood)]"
            >
              {copy.traditionsCueTe}
            </TeluguText>
          </a>
        ) : (
          <>
            <p className="type-caption mt-6 tracking-[0.2em] text-[var(--color-muted-brown)]">
              {copy.traditionsCueEn}
            </p>
            <TeluguText
              as="p"
              variant="body"
              className="mt-1 text-[var(--color-rosewood)] opacity-80"
            >
              {copy.traditionsCueTe}
            </TeluguText>
          </>
        )}
      </FadeIn>
    </div>
  );
}
