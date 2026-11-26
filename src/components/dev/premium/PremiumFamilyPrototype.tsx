/* eslint-disable @next/next/no-img-element */
"use client";

import { getAsset } from "@/config/assets";
import { familyConfig } from "@/config/family";
import { weddingConfig } from "@/config/wedding";

function MonogramCard({
  initial,
  nameEn,
  nameTe,
  relation,
  parents,
  place,
  teluguLine,
}: {
  initial: string;
  nameEn: string;
  nameTe: string;
  relation: string;
  parents: string;
  place?: string | null;
  teluguLine: string;
}) {
  const frame = getAsset(familyConfig.assets.groomFrame);
  const frameSrc = frame?.optimizedPath ?? null;

  return (
    <article className="premium-heritage__mono">
      <div className="premium-heritage__mono-frame">
        {frameSrc ? (
          <img
            src={frameSrc}
            alt=""
            className="ph-frame"
            decoding="async"
            draggable={false}
          />
        ) : null}
        <div className="premium-heritage__mono-aperture" aria-hidden>
          <span className="premium-heritage__mono-letter">{initial}</span>
        </div>
      </div>

      <h3 className="ph-couple" style={{ fontSize: "clamp(2.2rem, 8.5vw, 2.65rem)", marginTop: "0.55rem" }}>
        {nameEn}
      </h3>
      <p className="ph-caption" lang="te" style={{ marginTop: "0.1rem" }}>
        {nameTe}
      </p>

      <p className="ph-caption" style={{ marginTop: "0.45rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
        {relation}
      </p>
      <p className="ph-family-name" style={{ marginTop: "0.2rem", maxWidth: "14rem" }}>
        {parents}
      </p>
      {place ? (
        <p className="ph-caption" style={{ marginTop: "0.25rem" }}>
          {place}
        </p>
      ) : null}
      <p
        className="ph-caption"
        lang="te"
        style={{ marginTop: "0.4rem", maxWidth: "15rem", lineHeight: 1.5 }}
      >
        {teluguLine}
      </p>
    </article>
  );
}

/**
 * Chapter 04 prototype — Two Families, One Bond.
 * Compact stationery layout; intentional monograms (no invented portraits).
 */
export function PremiumFamilyPrototype() {
  const bg = getAsset(familyConfig.assets.background);
  const bgSrc = bg?.variants?.["768"] ?? bg?.optimizedPath ?? null;
  const { groom, bride } = weddingConfig.couple;
  const families = weddingConfig.families;

  return (
    <section
      className="premium-heritage__chapter premium-heritage__chapter--light"
      aria-label="Prototype: Two Families, One Bond"
    >
      <p className="premium-heritage__chapter-label">
        Chapter 04 · Two Families, One Bond
      </p>

      <div className="premium-heritage__plate" aria-hidden>
        {bgSrc ? (
          <img
            src={bgSrc}
            alt=""
            style={{ height: "48%", bottom: "auto", opacity: 0.55 }}
            decoding="async"
          />
        ) : null}
        <div className="premium-heritage__plate-continue--ivory absolute inset-0" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgb(247 235 213 / 0.55) 0%, var(--ph-ivory) 38%, var(--ph-ivory) 100%)",
          }}
        />
      </div>

      <div className="premium-heritage__content" style={{ gap: "0.4rem", paddingTop: "2rem", paddingBottom: "2.25rem" }}>
        <h2 className="ph-telugu" lang="te">
          {familyConfig.copy.teluguHeading}
        </h2>
        <p className="ph-section">Two Families, One Sacred Bond</p>

        <div className="premium-heritage__rule" aria-hidden>
          <span className="premium-heritage__rule-dot" />
        </div>

        <div className="premium-heritage__mono-grid" style={{ marginTop: "0.5rem", gap: "1.15rem" }}>
          <MonogramCard
            initial="G"
            nameEn={groom.firstName.en}
            nameTe={groom.teluguName ?? ""}
            relation="Eldest son of"
            parents={families.groom.displayLine ?? ""}
            teluguLine={families.groom.teluguLine ?? ""}
          />
          <MonogramCard
            initial="M"
            nameEn={bride.firstName.en}
            nameTe={bride.teluguName ?? ""}
            relation="Youngest daughter of"
            parents={families.bride.displayLine ?? ""}
            place={families.bride.nativePlace}
            teluguLine={families.bride.teluguLine ?? ""}
          />
        </div>

        <p
          className="ph-caption"
          style={{ marginTop: "0.85rem", letterSpacing: "0.08em", maxWidth: "18rem" }}
        >
          With the blessings of both families
        </p>
      </div>
    </section>
  );
}
