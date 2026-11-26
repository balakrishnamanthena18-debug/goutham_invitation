"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { TeluguText } from "@/components/shared/TeluguText";
import { weddingConfig } from "@/config/wedding";

export function VenueLunch() {
  const lunch = weddingConfig.lunch;
  if (!lunch?.followsCeremony) return null;

  return (
    <FadeIn delay={0.1}>
      <div className="mx-auto mt-8 max-w-sm px-2 text-center">
        <TeluguText
          as="p"
          variant="heading"
          className="text-[clamp(1.2rem,4.5vw,1.45rem)] text-[var(--color-royal-kumkum)]"
        >
          {lunch.labelTe}
        </TeluguText>
        <p className="type-eyebrow mt-2 tracking-[0.22em] text-[var(--color-dark-gold)]">
          {lunch.labelEn}
        </p>
        <p className="type-editorial mt-2 text-[var(--color-rosewood)]">
          {lunch.detailEn}
        </p>
        <TeluguText
          as="p"
          variant="body"
          className="mt-1 text-[var(--color-rosewood)] opacity-90"
        >
          {lunch.detailTe}
        </TeluguText>
      </div>
    </FadeIn>
  );
}
