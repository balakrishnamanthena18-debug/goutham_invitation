"use client";

import { useState } from "react";
import { DevStudioNav } from "@/components/dev/DevStudioNav";
import { SacredBeginning } from "@/components/sections/SacredBeginning";
import { getAsset } from "@/config/assets";
import { sacredBeginningConfig } from "@/config/sacred-beginning";

const WIDTHS = [320, 390, 430, 480] as const;

export function SacredBeginningLab() {
  const [width, setWidth] = useState<(typeof WIDTHS)[number]>(390);
  const bg = getAsset(sacredBeginningConfig.assets.background);
  const center = getAsset(sacredBeginningConfig.assets.centerpiecePreview);
  const toran = getAsset(sacredBeginningConfig.assets.toranPreview);

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <DevStudioNav current="sacred" />

        <header className="mb-6">
          <p className="type-eyebrow text-[var(--text-accent-gold)]">
            Development only · Phase 08
          </p>
          <h1 className="type-hero mt-2">Sacred Beginning Laboratory</h1>
          <p className="type-caption mt-2 text-[var(--text-muted)]">
            Production scene uses the mandap plate alone — kalasam pots, deepams,
            and garlands are baked in. Isolated cutouts are for inspection only.
          </p>
        </header>

        <div className="mb-6 flex flex-wrap gap-2">
          {WIDTHS.map((w) => (
            <button
              key={w}
              type="button"
              className={`rounded-md px-3 py-1.5 text-xs ${
                width === w
                  ? "bg-kumkum text-ivory"
                  : "border border-gold/55 text-rosewood"
              }`}
              onClick={() => setWidth(w)}
            >
              {w}px
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div
            className="mx-auto overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-decorative)] shadow-lg"
            style={{ width }}
          >
            <SacredBeginning />
          </div>

          <aside className="space-y-4 text-sm">
            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">Production plate</h2>
              <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
                <li>{sacredBeginningConfig.assets.background}</li>
                <li className="text-[var(--text-muted)]">{bg?.sourceFilename}</li>
                <li>Flame sprites: off (baked lamps)</li>
              </ul>
            </section>

            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">Inspection only</h2>
              <ul className="space-y-1 text-xs text-[var(--text-muted)]">
                <li>
                  Centerpiece preview:{" "}
                  {center?.id ?? sacredBeginningConfig.assets.centerpiecePreview}
                </li>
                <li>
                  Toran preview:{" "}
                  {toran?.id ?? sacredBeginningConfig.assets.toranPreview}
                </li>
              </ul>
              {center?.optimizedPath ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={center.optimizedPath}
                  alt=""
                  className="mt-2 w-full object-contain"
                />
              ) : null}
              {toran?.optimizedPath ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={toran.optimizedPath}
                  alt=""
                  className="mt-2 w-full object-contain"
                />
              ) : null}
            </section>

            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">Missing cutouts</h2>
              <ul className="space-y-1 text-xs text-[var(--text-muted)]">
                <li>Isolated Mangala Kalasam</li>
                <li>Homam / sacred-fire plate</li>
                <li>Isolated pasupu / kumkuma</li>
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
