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
          : 0.07;

  return (
    <div
      className="entrance-ambient-light pointer-events-none absolute inset-0 transition-opacity duration-700"
      style={{
        ...layerStyle("ambientIllumination"),
        opacity,
        background:
          mode === "opening" || mode === "entered"
            ? `radial-gradient(ellipse 36% 32% at 50% 38%, rgb(255 220 160 / 0.72), transparent 72%),
               radial-gradient(ellipse 48% 52% at 50% 52%, rgb(255 200 130 / 0.38), transparent 74%),
               radial-gradient(ellipse 70% 40% at 50% 18%, rgb(255 190 120 / 0.16), transparent 65%)`
            : `radial-gradient(ellipse 55% 40% at 50% 35%, rgb(255 200 130 / 0.42), transparent 70%),
               radial-gradient(ellipse 40% 28% at 18% 58%, rgb(255 170 90 / 0.18), transparent 70%),
               radial-gradient(ellipse 40% 28% at 82% 56%, rgb(255 170 90 / 0.18), transparent 70%)`,
        mixBlendMode: "soft-light",
      }}
      aria-hidden
    />
  );
}
