"use client";

import { FlameSprite } from "@/components/effects/FlameSprite";
import {
  flameAnchors,
  type EffectsQuality,
} from "@/config/entrance-effects";
import { layerStyle } from "@/config/layers";

export function DeepamFlames({
  enabled = true,
  reducedMotion = false,
  quality = "standard",
  showAnchors = false,
}: {
  enabled?: boolean;
  reducedMotion?: boolean;
  quality?: EffectsQuality;
  showAnchors?: boolean;
}) {
  if (!enabled) return null;
  const showGlow = quality !== "low";

  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={layerStyle("brassLamps")}
      aria-hidden
    >
      {flameAnchors.map((anchor) => (
        <FlameSprite
          key={anchor.id}
          anchor={anchor}
          reducedMotion={reducedMotion}
          showGlow={showGlow}
        />
      ))}
      {showAnchors
        ? flameAnchors.map((a) => (
            <span
              key={`mark-${a.id}`}
              className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-200 bg-orange-500/80"
              style={{ left: `${a.x * 100}%`, top: `${a.y * 100}%` }}
              title={a.label}
            />
          ))
        : null}
    </div>
  );
}
