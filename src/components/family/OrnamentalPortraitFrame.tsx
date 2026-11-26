"use client";

/* eslint-disable @next/next/no-img-element */

import type { ReactNode } from "react";
import { getAsset } from "@/config/assets";
import { layerStyle } from "@/config/layers";

/**
 * Decorative wedding frame with an inner aperture for portrait or monogram.
 * Frame sits under the aperture so any baked center fill cannot wash content.
 */
export function OrnamentalPortraitFrame({
  frameAssetId,
  children,
  className = "",
  tone = "ivory",
}: {
  frameAssetId: string;
  children: ReactNode;
  className?: string;
  /** Inner aperture wash — bride may use a muted lotus tint. */
  tone?: "ivory" | "lotus";
}) {
  const frame = getAsset(frameAssetId);
  const apertureBg =
    tone === "lotus"
      ? "linear-gradient(165deg,#fbf1ef,#f3e0d8 55%,#ead4c4)"
      : "linear-gradient(165deg,#fbf6eb,#efe2c8)";

  return (
    <div className={`relative mx-auto aspect-[0.9] w-full max-w-[15.5rem] ${className}`.trim()}>
      {frame?.optimizedPath ? (
        <img
          src={frame.variants?.["768"] ?? frame.optimizedPath}
          alt=""
          className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-contain"
          style={layerStyle("architecturalForeground")}
          draggable={false}
          decoding="async"
          loading="lazy"
        />
      ) : null}

      <div
        className="absolute inset-[13%_14%_14%_14%] z-[2] overflow-hidden rounded-[40%_40%_16%_16%/26%_26%_12%_12%] shadow-[inset_0_0_0_1px_rgb(184_148_80_/0.28)]"
        style={{
          ...layerStyle("mainContent"),
          background: apertureBg,
        }}
      >
        {children}
      </div>
    </div>
  );
}
