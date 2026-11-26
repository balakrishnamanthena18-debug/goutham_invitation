"use client";

/* eslint-disable @next/next/no-img-element */

import { SceneBackground } from "@/components/shared/SceneBackground";
import { getAsset } from "@/config/assets";
import { sacredBeginningConfig } from "@/config/sacred-beginning";
import { layerStyle } from "@/config/layers";

/**
 * Mandap plate owns architecture, garlands, deepams, and kalasam pots.
 * Only soft readability + botanical wash are layered on top.
 */
export function SacredScene({ priority = false }: { priority?: boolean }) {
  const shadow = getAsset(sacredBeginningConfig.assets.botanicalShadow);

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div
        className="absolute inset-0"
        style={{
          ...layerStyle("baseBackground"),
          background:
            "linear-gradient(180deg, #2a1814 0%, #1a0e0c 55%, #120908 100%)",
        }}
      />

      <div className="absolute inset-0">
        <SceneBackground
          assetId={sacredBeginningConfig.assets.background}
          preferredWidth={768}
          objectFit="cover"
          objectPosition="center center"
          overlay="none"
          priority={priority}
        />
      </div>

      {/* Soft golden wash echoing baked deepam light — no sprite flames */}
      <div
        className="sacred-lamp-glow absolute inset-0"
        style={layerStyle("ambientIllumination")}
      />

      <div
        className="sacred-readability absolute inset-0"
        style={layerStyle("readabilityOverlay")}
      />

      {shadow?.optimizedPath ? (
        <img
          src={shadow.optimizedPath}
          alt=""
          className="absolute inset-x-0 bottom-0 h-[26%] w-full object-cover opacity-[0.12] mix-blend-multiply"
          style={layerStyle("distantDecoration")}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
        />
      ) : null}
    </div>
  );
}
