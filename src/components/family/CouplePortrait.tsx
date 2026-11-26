"use client";

import {
  useFamilyDetails,
  useFamilyPerson,
} from "@/components/family/FamilyDataContext";
import { getAsset } from "@/config/assets";
import type { FamilySide } from "@/lib/family";
import { displayName, monogramInitial } from "@/lib/family";

export function CouplePortrait({
  side,
  forceMonogram = false,
}: {
  side: FamilySide;
  /** Lab-only: preview monogram even if a portrait id exists. */
  forceMonogram?: boolean;
}) {
  const person = useFamilyPerson(side);
  const family = useFamilyDetails(side);
  const name = displayName(person);
  const assetId = forceMonogram ? null : family.portraitAssetId;
  const asset = assetId ? getAsset(assetId) : null;
  const src = asset?.optimizedPath ?? null;
  const initial = monogramInitial(person);

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- framed aperture needs object-position control
      <img
        src={asset?.variants?.["768"] ?? src}
        alt={`Portrait of ${name}`}
        className="h-full w-full object-cover"
        style={{
          objectPosition: family.portraitObjectPosition ?? "center center",
        }}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    );
  }

  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_40%,#fff8ea_0%,#f0e2c4_55%,#e6d3a8_100%)]"
      role="img"
      aria-label={`${name} monogram`}
    >
      <span
        className="select-none text-[clamp(3.75rem,22vw,5.25rem)] leading-none text-[var(--color-royal-kumkum)]"
        style={{ fontFamily: "var(--font-script)" }}
        aria-hidden
      >
        {initial}
      </span>
      <span
        className="mt-2 text-[0.65rem] uppercase tracking-[0.32em]"
        style={{ color: "#8a6a2f", fontFamily: "var(--font-display)" }}
        aria-hidden
      >
        {side === "groom" ? "Groom" : "Bride"}
      </span>
    </div>
  );
}
