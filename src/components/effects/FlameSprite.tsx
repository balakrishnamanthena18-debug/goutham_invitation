"use client";

/* eslint-disable @next/next/no-img-element */

import type { FlameAnchor } from "@/config/entrance-effects";
import { getAsset } from "@/config/assets";

/**
 * Soft illumination overlay on a baked lamp wick — not a hard second flame silhouette.
 */
export function FlameSprite({
  anchor,
  reducedMotion,
  showGlow,
}: {
  anchor: FlameAnchor;
  reducedMotion: boolean;
  showGlow: boolean;
}) {
  const flame = getAsset("effects.transparentFlame");
  const src = flame?.optimizedPath;
  if (!src) return null;

  return (
    <div
      className="entrance-flame-anchor pointer-events-none absolute"
      style={{
        left: `${anchor.x * 100}%`,
        top: `${anchor.y * 100}%`,
        width: `${anchor.width * 100}%`,
        height: `${anchor.height * 100}%`,
        transform: `translate(-50%, -85%) rotate(${anchor.rotationDeg}deg)`,
      }}
      data-flame-id={anchor.id}
    >
      {showGlow ? (
        <span
          className="entrance-flame-glow absolute inset-[-40%] rounded-full"
          style={{
            opacity: reducedMotion ? 0.2 : undefined,
            animationDelay: `${anchor.delaySec}s`,
            animationDuration: `${anchor.flickerDurationSec * 1.2}s`,
          }}
          aria-hidden
        />
      ) : null}
      <img
        src={src}
        alt=""
        draggable={false}
        className={
          reducedMotion
            ? "entrance-flame-sprite entrance-flame-sprite--static"
            : "entrance-flame-sprite"
        }
        style={{
          opacity: anchor.baseOpacity,
          mixBlendMode: anchor.blend,
          animationDelay: `${anchor.delaySec}s`,
          animationDuration: `${anchor.flickerDurationSec}s`,
          ["--flame-flicker" as string]: String(anchor.flickerIntensity),
        }}
      />
    </div>
  );
}
