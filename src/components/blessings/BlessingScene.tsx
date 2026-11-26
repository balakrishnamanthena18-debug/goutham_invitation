"use client";

import { SceneBackground } from "@/components/shared/SceneBackground";
import { getAsset } from "@/config/assets";
import { blessingsConfig } from "@/config/blessings";
import { layerStyle } from "@/config/layers";

/**
 * Photographic mandap environment for Divine Blessings.
 * Uses blessings.background (ivory golden light) — not the reference screenshot.
 */
export function BlessingScene({ priority = false }: { priority?: boolean }) {
  const shadow = getAsset(blessingsConfig.assets.botanicalShadow);

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <SceneBackground
        assetId={blessingsConfig.assets.background}
        preferredWidth={768}
        objectFit="cover"
        objectPosition="center top"
        overlay="none"
        priority={priority}
      />

      {/* Soft central ivory wash for burgundy type — not a card */}
      <div
        className="blessings-readability absolute inset-0"
        style={layerStyle("readabilityOverlay")}
      />

      {shadow?.optimizedPath ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={shadow.optimizedPath}
          alt=""
          className="absolute inset-x-0 top-0 h-[42%] w-full object-cover opacity-[0.22] mix-blend-multiply"
          style={layerStyle("distantDecoration")}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
        />
      ) : null}
    </div>
  );
}
