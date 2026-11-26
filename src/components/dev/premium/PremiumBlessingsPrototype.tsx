/* eslint-disable @next/next/no-img-element */
"use client";

import { getAsset } from "@/config/assets";
import { blessingsConfig } from "@/config/blessings";
import { weddingConfig } from "@/config/wedding";

/**
 * Chapter 02 prototype — Divine Blessings.
 * Demonstrates contrast, hierarchy, and ivory plate continuity (no grey gap).
 */
export function PremiumBlessingsPrototype() {
  const bg = getAsset(blessingsConfig.assets.background);
  const ganesha = getAsset(blessingsConfig.assets.ganesha);
  const bgSrc = bg?.variants?.["768"] ?? bg?.optimizedPath ?? null;
  const ganeshaSrc = ganesha?.optimizedPath ?? null;
  const { groom, bride } = weddingConfig.couple;
  const ancestral = weddingConfig.ancestralBlessings;

  return (
    <section
      className="premium-heritage__chapter premium-heritage__chapter--light"
      aria-label="Prototype: Divine Blessings"
    >
      <p className="premium-heritage__chapter-label">Chapter 02 · Divine Blessings</p>

      <div className="premium-heritage__plate" aria-hidden>
        {bgSrc ? (
          <img
            src={bgSrc}
            alt=""
            style={{ objectPosition: "center 18%" }}
            decoding="async"
          />
        ) : null}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, transparent 58%, color-mix(in srgb, var(--ph-ivory) 35%, transparent) 78%, var(--ph-ivory) 100%)",
          }}
        />
        <div className="premium-heritage__read--center absolute inset-0" />
      </div>

      <div className="premium-heritage__content" style={{ paddingTop: "2rem", gap: "0.85rem" }}>
        {ganeshaSrc ? (
          <img
            src={ganeshaSrc}
            alt={
              ganesha?.alt ??
              "Seated Lord Ganesha on a lotus pedestal with ceremonial oil lamps"
            }
            className="premium-heritage__ganesha"
            decoding="async"
            draggable={false}
          />
        ) : null}

        <h2 className="ph-telugu" lang="te">
          {blessingsConfig.copy.namahaTe}
        </h2>

        <div className="space-y-0.5">
          {blessingsConfig.copy.invocationLines.map((line) => (
            <p
              key={line}
              className="ph-body"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(0.95rem, 3vw, 1.1rem)",
                letterSpacing: "0.02em",
                maxWidth: "20rem",
              }}
            >
              {line}
            </p>
          ))}
        </div>

        {ancestral?.en ? (
          <p className="ph-caption" style={{ maxWidth: "18rem" }}>
            {ancestral.en}
          </p>
        ) : null}
        {ancestral?.te ? (
          <p className="ph-caption" lang="te" style={{ maxWidth: "18rem", opacity: 0.92 }}>
            {ancestral.te}
          </p>
        ) : null}

        <div className="premium-heritage__rule" aria-hidden>
          <span className="premium-heritage__rule-dot" />
        </div>

        <div className="flex flex-col items-center" style={{ gap: "0.1rem" }}>
          <p className="ph-couple">{groom.firstName.en}</p>
          <span className="ph-amp" aria-hidden>
            &
          </span>
          <p className="ph-couple">{bride.firstName.en}</p>
        </div>

        <p className="ph-telugu" lang="te" style={{ fontSize: "clamp(1.15rem, 3.5vw, 1.4rem)" }}>
          {blessingsConfig.copy.weddingTe}
        </p>

        <p className="ph-caption" style={{ letterSpacing: "0.18em", textTransform: "uppercase" }}>
          Continue the invitation
        </p>
      </div>
    </section>
  );
}
