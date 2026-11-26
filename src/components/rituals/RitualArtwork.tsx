"use client";

/* eslint-disable @next/next/no-img-element */

import { getAsset } from "@/config/assets";
import type { RitualDefinition } from "@/config/wedding-rituals";
import { layerStyle } from "@/config/layers";

export function RitualArtwork({
  ritual,
  className = "",
}: {
  ritual: RitualDefinition;
  className?: string;
}) {
  const art = ritual.artworkAssetId
    ? getAsset(ritual.artworkAssetId)
    : null;

  if (ritual.id === "mangalya-dharana") {
    return (
      <div
        className={`relative mx-auto aspect-[0.9] w-full max-w-[14.5rem] ${className}`.trim()}
      >
        {art?.optimizedPath ? (
          <img
            src={art.variants?.["768"] ?? art.optimizedPath}
            alt=""
            className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-contain"
            style={layerStyle("architecturalForeground")}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        ) : null}
        <div
          className="absolute inset-[14%] z-[2] flex flex-col items-center justify-center overflow-hidden rounded-[40%_40%_16%_16%/26%_26%_12%_12%] bg-[radial-gradient(ellipse_at_50%_40%,#fff4e4_0%,#ead6b0_70%,#d9bf8a_100%)]"
          style={layerStyle("mainContent")}
          role="img"
          aria-label={ritual.alt}
        >
          <span
            className="select-none text-[clamp(2.4rem,14vw,3.4rem)] leading-none text-[var(--color-royal-kumkum)]"
            style={{ fontFamily: "var(--font-script)" }}
            aria-hidden
          >
            మా
          </span>
          <span
            className="mt-2 text-[0.62rem] uppercase tracking-[0.34em] text-[var(--color-dark-gold)]"
            style={{ fontFamily: "var(--font-display)" }}
            aria-hidden
          >
            Mangalyam
          </span>
        </div>
      </div>
    );
  }

  if (!art?.optimizedPath) return null;

  const isContain = art.transparency !== "opaque";

  return (
    <div
      className={`relative mx-auto w-full max-w-[19rem] ${
        isContain ? "aspect-[1.35]" : "aspect-[1.4]"
      } ${className}`.trim()}
    >
      <img
        src={art.variants?.["768"] ?? art.optimizedPath}
        alt={ritual.alt}
        className={`h-full w-full ${
          isContain ? "object-contain drop-shadow-[0_16px_28px_rgb(40_18_12_/0.28)]" : "object-cover rounded-[0.35rem]"
        }`}
        style={layerStyle("mainSubject")}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </div>
  );
}
