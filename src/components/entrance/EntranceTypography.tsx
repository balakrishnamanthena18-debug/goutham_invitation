"use client";

import { forwardRef } from "react";
import { WeddingMonogram } from "@/components/shared/WeddingMonogram";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { layerStyle } from "@/config/layers";
import { weddingConfig } from "@/config/wedding";

/** Opacity is driven by GSAP during the entrance sequence (via ref). */
export const EntranceTypography = forwardRef<
  HTMLDivElement,
  { active: boolean }
>(function EntranceTypography({ active }, ref) {
  const { groom, bride } = weddingConfig.couple;

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      style={layerStyle("mainContent")}
      aria-hidden={!active}
    >
      <div className="entrance-copy-panel max-w-[18rem] sm:max-w-[20rem]">
        <WeddingMonogram
          size={72}
          tone="ivory"
          className="mx-auto drop-shadow-sm"
        />

        <p className="type-eyebrow mt-5 tracking-[0.28em] text-[var(--color-pale-gold)]">
          WITH ALL OUR HEARTS
        </p>

        <h1 className="type-hero mt-3 text-[var(--color-silk-ivory)]">
          You are invited
        </h1>

        <p className="type-eyebrow mt-3 tracking-[0.22em] text-[var(--color-pale-gold)]">
          TO THE WEDDING CEREMONY OF
        </p>

        <p className="type-couple mt-2 text-[clamp(2.4rem,9vw,4.25rem)] leading-[1.05] text-[var(--color-silk-ivory)]">
          {groom.firstName.en} &amp; {bride.firstName.en}
        </p>

        <GoldDivider variant="lotus" tone="gold" className="mt-4 opacity-90" />

        <p className="type-calendar-label mt-4 tracking-[0.18em] text-[var(--color-pale-gold)]">
          04 DECEMBER 2026
        </p>

        <p className="type-caption mt-4 text-[var(--color-champagne)]/90">
          A sacred journey awaits.
        </p>
      </div>
    </div>
  );
});
