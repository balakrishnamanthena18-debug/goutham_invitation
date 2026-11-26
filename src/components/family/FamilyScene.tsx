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
      {/* Solid ivory base so long scroll regions never fall into dark shell */}
      <div
        className="absolute inset-0"
        style={{
          ...layerStyle("baseBackground"),
          background:
            "linear-gradient(180deg, #f7efe0 0%, #f3e8d4 45%, #efe0c8 100%)",
        }}
      />

      {/* Plate art — soft opacity so typography stays editorial */}
      <div className="absolute inset-0 opacity-[0.55]">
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
