"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { TeluguText } from "@/components/shared/TeluguText";
import { weddingConfig } from "@/config/wedding";
import { getWeddingDateParts } from "@/lib/wedding-date";

export function VenueMuhurtham() {
  const parts = getWeddingDateParts();
  const m = weddingConfig.muhurtham;

  return (
    <FadeIn>
      <div className="venue-plaque mx-auto mt-8 max-w-[18rem] px-4 py-5 text-center">
        <p className="type-eyebrow tracking-[0.28em] text-[var(--color-dark-gold)]">
          {parts.weekdayEn}
        </p>
        <p
          className="mt-2 text-[clamp(1.55rem,5.5vw,2rem)] leading-tight text-[var(--color-royal-kumkum)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {parts.displayEn}
        </p>

        {m.label?.te ? (
          <TeluguText
            as="p"
            variant="heading"
            className="mt-4 text-[clamp(1.25rem,4.5vw,1.55rem)] text-[var(--color-royal-kumkum)]"
          >
            {m.label.te}
          </TeluguText>
        ) : null}

        {m.timeDisplayEn ? (
          <p
            className="mt-2 text-[clamp(1.35rem,5vw,1.75rem)] tabular-nums text-[var(--color-royal-kumkum)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {m.timeDisplayEn}
          </p>
        ) : null}

        <div className="mt-4 space-y-1">
          {m.lagnam?.en ? (
            <p className="type-caption text-[var(--color-muted-brown)]">
              {m.lagnam.en}
            </p>
          ) : null}
          {m.nakshatram?.en ? (
            <p className="type-caption text-[var(--color-muted-brown)]">
              {m.nakshatram.en}
            </p>
          ) : null}
        </div>

        {m.presentationTe?.length ? (
          <div className="mt-4 space-y-0.5" lang="te">
            {m.presentationTe.map((line) => (
              <p
                key={line}
                className="text-[0.85rem] leading-relaxed text-[var(--color-rosewood)]"
                style={{ fontFamily: "var(--font-telugu)" }}
              >
                {line}
              </p>
            ))}
          </div>
        ) : null}
      </div>
    </FadeIn>
  );
}
