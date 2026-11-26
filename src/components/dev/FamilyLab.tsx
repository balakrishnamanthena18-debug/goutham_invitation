"use client";

import { useState } from "react";
import { DevStudioNav } from "@/components/dev/DevStudioNav";
import {
  FamilyLabPreviewProvider,
  type FamilyLabMode,
} from "@/components/dev/FamilyLabPreview";
import { FamilyIntroduction } from "@/components/sections/FamilyIntroduction";
import { getAsset } from "@/config/assets";
import { familyConfig } from "@/config/family";
import { familyContentGaps } from "@/lib/family";
import { weddingConfig } from "@/config/wedding";

const WIDTHS = [320, 390, 430, 480] as const;

export function FamilyLab() {
  const [width, setWidth] = useState<(typeof WIDTHS)[number]>(390);
  const [forceMonogram, setForceMonogram] = useState(true);
  const [mode, setMode] = useState<FamilyLabMode>("production");
  const bg = getAsset(familyConfig.assets.background);

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <DevStudioNav current="family" />

        <header className="mb-6">
          <p className="type-eyebrow text-[var(--text-accent-gold)]">
            Development only · Phase 07
          </p>
          <h1 className="type-hero mt-2">Family Laboratory</h1>
          <p className="type-caption mt-2 text-[var(--text-muted)]">
            Production family composition. Sample parent data stays out of the
            guest homepage — only confirmed weddingConfig fields render there.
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
          <label className="flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={forceMonogram}
              onChange={(e) => setForceMonogram(e.target.checked)}
            />
            Force monogram mode
          </label>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {(
            [
              ["production", "Production data"],
              ["longNames", "Long names"],
              ["withParents", "With parents (sample)"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`rounded-md px-3 py-1.5 text-xs ${
                mode === id
                  ? "bg-kumkum text-ivory"
                  : "border border-gold/55 text-rosewood"
              }`}
              onClick={() => setMode(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div
            className="mx-auto overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-decorative)] shadow-lg"
            style={{ width }}
          >
            <FamilyLabPreviewProvider mode={mode}>
              <FamilyIntroduction forceMonogram={forceMonogram} />
            </FamilyLabPreviewProvider>
          </div>

          <aside className="space-y-4 text-sm">
            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">Confirmed</h2>
              <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
                <li>Groom: {weddingConfig.couple.groom.firstName.en}</li>
                <li>Bride: {weddingConfig.couple.bride.firstName.en}</li>
                <li>Background: {familyConfig.assets.background}</li>
                <li className="text-[var(--text-muted)]">{bg?.sourceFilename}</li>
              </ul>
            </section>

            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">Missing (documented)</h2>
              <ul className="space-y-1 text-xs text-[var(--text-muted)]">
                <li>Parents (both sides)</li>
                <li>Surnames / native places</li>
                <li>Telugu personal names</li>
                <li>Genuine portraits</li>
                <li>
                  Gaps object keys:{" "}
                  {Object.keys(familyContentGaps.groom).length * 2} fields
                </li>
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
