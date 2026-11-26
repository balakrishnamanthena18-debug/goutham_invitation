"use client";

/* eslint-disable @next/next/no-img-element */
import { getAsset } from "@/config/assets";
import {
  corridorDeepams,
  corridorEnhancementConfig,
  corridorFloorPetals,
} from "@/config/corridor-enhancement";
import { entranceEffectsConfig } from "@/config/entrance-effects";
import { layerStyle } from "@/config/layers";

/**
 * Ceremonial enrichment for the OPENED corridor only.
 * Masked to the doorway aperture — never alters the closed-door plate.
 * No names, dates, or invitation copy.
 */
export function CorridorEnhancement({
  active,
  reducedMotion = false,
}: {
  active: boolean;
  reducedMotion?: boolean | null;
}) {
  const cfg = corridorEnhancementConfig;
  const aperture = getAsset("entrance.emptyDoorway");
  const mandap = getAsset(cfg.mandap.assetId);
  const deepam = getAsset(cfg.deepamAssetId);
  const toran = getAsset(cfg.garlandAssetId);
  const maskUrl = aperture?.optimizedPath;

  const petalSprites = entranceEffectsConfig.petalSpriteIds
    .map((id) => getAsset(id)?.optimizedPath)
    .filter(Boolean) as string[];

  return (
    <div
      className={[
        "corridor-enhance",
        active ? "corridor-enhance--active" : "",
        reducedMotion ? "corridor-enhance--reduced" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        ...layerStyle("distantDecoration"),
        ...(maskUrl
          ? {
              WebkitMaskImage: `url(${maskUrl})`,
              maskImage: `url(${maskUrl})`,
              WebkitMaskSize: "cover",
              maskSize: "cover",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
            }
          : {}),
      }}
      aria-hidden
    >
      {/* Distant mandap enrichment — soft photographic blend */}
      {mandap?.optimizedPath ? (
        <img
          src={mandap.optimizedPath}
          alt=""
          className="corridor-enhance-mandap"
          style={{
            opacity: cfg.mandap.opacity,
            WebkitMaskImage: cfg.mandap.mask,
            maskImage: cfg.mandap.mask,
          }}
          draggable={false}
          decoding="async"
        />
      ) : null}

      {/* Warm ceremonial light at the mandap vanishing point */}
      <div className="corridor-enhance-mandap-light" />

      {/* Atmospheric depth haze toward the far arch */}
      <div className="corridor-enhance-haze" />

      {/* Soft marigold–jasmine accent at the distant mandap lintel */}
      {toran?.optimizedPath ? (
        <img
          src={toran.optimizedPath}
          alt=""
          className="corridor-enhance-toran"
          draggable={false}
          decoding="async"
        />
      ) : null}

      {/* Perspective-receding brass deepams */}
      {deepam?.optimizedPath
        ? corridorDeepams.map((lamp) => (
            <img
              key={lamp.id}
              src={deepam.optimizedPath!}
              alt=""
              className="corridor-enhance-deepam"
              style={{
                left: `${lamp.x * 100}%`,
                top: `${lamp.y * 100}%`,
                width: `${lamp.width * 100}%`,
                opacity: lamp.opacity,
                transform: `translate(-50%, -100%)${lamp.flip ? " scaleX(-1)" : ""}`,
              }}
              draggable={false}
              decoding="async"
            />
          ))
        : null}

      {/* Traditional white Telugu muggu — perspective-aligned to the floor */}
      <div
        className="corridor-enhance-muggu"
        style={{
          left: `${cfg.muggu.x * 100}%`,
          top: `${cfg.muggu.y * 100}%`,
          width: `${cfg.muggu.width * 100}%`,
        }}
      >
        <svg viewBox="0 0 200 200" className="corridor-enhance-muggu-svg">
          <g
            fill="none"
            stroke="rgb(255 252 245 / 0.88)"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="100,18 182,100 100,182 18,100" />
            <polygon points="100,42 158,100 100,158 42,100" />
            <circle cx="100" cy="100" r="22" />
            <circle cx="100" cy="100" r="8" fill="rgb(255 252 245 / 0.75)" stroke="none" />
            {/* Corner dots — classic muggu punctuation */}
            <circle cx="100" cy="18" r="2.4" fill="rgb(255 252 245 / 0.9)" stroke="none" />
            <circle cx="182" cy="100" r="2.4" fill="rgb(255 252 245 / 0.9)" stroke="none" />
            <circle cx="100" cy="182" r="2.4" fill="rgb(255 252 245 / 0.9)" stroke="none" />
            <circle cx="18" cy="100" r="2.4" fill="rgb(255 252 245 / 0.9)" stroke="none" />
            <circle cx="48" cy="48" r="1.8" fill="rgb(255 252 245 / 0.8)" stroke="none" />
            <circle cx="152" cy="48" r="1.8" fill="rgb(255 252 245 / 0.8)" stroke="none" />
            <circle cx="152" cy="152" r="1.8" fill="rgb(255 252 245 / 0.8)" stroke="none" />
            <circle cx="48" cy="152" r="1.8" fill="rgb(255 252 245 / 0.8)" stroke="none" />
          </g>
        </svg>
      </div>

      {/* Natural floor petal scatter along the walkway */}
      {corridorFloorPetals.map((p, i) => {
        const src = petalSprites[p.sprite % Math.max(petalSprites.length, 1)];
        if (!src) return null;
        return (
          <img
            key={`floor-petal-${i}`}
            src={src}
            alt=""
            className="corridor-enhance-floor-petal"
            style={{
              left: `${p.x * 100}%`,
              top: `${p.y * 100}%`,
              width: `${p.size * 100}%`,
              opacity: p.opacity,
              transform: `translate(-50%, -50%) rotate(${p.rot}deg)`,
            }}
            draggable={false}
            decoding="async"
          />
        );
      })}
    </div>
  );
}
