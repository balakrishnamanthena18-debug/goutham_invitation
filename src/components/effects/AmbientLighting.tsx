"use client";

import { entranceEffectsConfig } from "@/config/entrance-effects";
import { layerStyle } from "@/config/layers";

export function AmbientLighting({
  mode,
  enabled = true,
}: {
  mode: "closed" | "preparing" | "opening" | "entered";
  enabled?: boolean;
}) {
  if (!enabled) return null;
  const { illumination } = entranceEffectsConfig;

  const opacity =
    mode === "preparing"
      ? illumination.preparingWarmth
      : mode === "opening"
        ? illumination.openingInterior
        : mode === "entered"
          ? illumination.enteredCalm
          : 0.04;

  return (
    <div
      className="pointer-events-none absolute inset-0 transition-opacity duration-700"
      style={{
        ...layerStyle("ambientIllumination"),
        opacity,
        background:
          mode === "opening" || mode === "entered"
            ? `radial-gradient(ellipse 42% 48% at 50% 48%, rgb(255 210 140 / 0.55), transparent 70%),
               radial-gradient(ellipse 70% 40% at 50% 20%, rgb(255 190 120 / 0.18), transparent 65%)`
            : `radial-gradient(ellipse 55% 40% at 50% 35%, rgb(255 200 130 / 0.35), transparent 70%)`,
        mixBlendMode: "soft-light",
      }}
      aria-hidden
    />
  );
}
