"use client";

/* eslint-disable @next/next/no-img-element */

import { SceneBackground } from "@/components/shared/SceneBackground";
import { getAsset } from "@/config/assets";
import { familyConfig } from "@/config/family";
import { layerStyle } from "@/config/layers";

export function FamilyScene({ priority = false }: { priority?: boolean }) {
  const shadow = getAsset(familyConfig.assets.botanicalShadow);

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {/* Warm stone base — deeper than flat ivory */}
      <div
        className="absolute inset-0"
        style={{
          ...layerStyle("baseBackground"),
          background:
            "linear-gradient(180deg, #ebe0cc 0%, #e4d4b8 45%, #dcc8a8 100%)",
        }}
      />

      {/* Full-bleed plate — richer photographic depth */}
      <div className="absolute inset-0 opacity-[0.96] saturate-[1.06] contrast-[1.04]">
        <SceneBackground
          assetId={familyConfig.assets.background}
          preferredWidth={768}
          objectFit="cover"
          objectPosition="center top"
          overlay="none"
          priority={priority}
        />
      </div>

      <div
        className="family-readability absolute inset-0"
        style={layerStyle("readabilityOverlay")}
      />
      {shadow?.optimizedPath ? (
        <img
          src={shadow.optimizedPath}
          alt=""
          className="absolute inset-x-0 bottom-0 h-[28%] w-full object-cover opacity-[0.14] mix-blend-multiply"
          style={layerStyle("distantDecoration")}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
        />
      ) : null}
    </div>
  );
}
