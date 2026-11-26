"use client";

import { forwardRef } from "react";
import { WeddingMonogram } from "@/components/shared/WeddingMonogram";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { TeluguText } from "@/components/shared/TeluguText";
import { layerStyle } from "@/config/layers";
import { weddingConfig } from "@/config/wedding";

/**
 * Screen 01 — Grand Invitation.
 * Architecture is the hero; couple names are reserved for Divine Blessings.
 */
export const EntranceTypography = forwardRef<
  HTMLDivElement,
  { active: boolean }
>(function EntranceTypography({ active }, ref) {
  const invocation = weddingConfig.auspiciousInvocation;
  const dateLabel = weddingConfig.weddingDate.displayEn;

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      style={layerStyle("mainContent")}
      aria-hidden={!active}
    >
      <div className="entrance-copy-panel max-w-[17.5rem] sm:max-w-[19rem]">
        <WeddingMonogram
          size={64}
          tone="ivory"
          className="mx-auto drop-shadow-sm"
        />

        {invocation?.te?.length ? (
          <TeluguText
            as="p"
            variant="body"
            className="mt-5 text-[0.82rem] leading-relaxed tracking-[0.04em] text-[var(--color-pale-gold)]"
          >
            {invocation.te.map((line) => line.replace(/!+$/, "")).join(" · ")}
          </TeluguText>
        ) : null}

        <h1
          className="mt-4 text-[clamp(1.65rem,6.2vw,2.15rem)] leading-[1.15] text-[var(--color-silk-ivory)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          A Sacred Invitation
        </h1>

        <p className="type-caption mt-3 text-[var(--color-champagne)]/90">
          Together with our families
        </p>

        <GoldDivider variant="lotus" tone="gold" className="mt-4 opacity-85" />

        <p className="type-calendar-label mt-3 tracking-[0.16em] text-[var(--color-pale-gold)]/85">
          {dateLabel.toUpperCase()}
        </p>
      </div>
    </div>
  );
});
