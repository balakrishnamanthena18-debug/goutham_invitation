"use client";

import { useState } from "react";
import { DevStudioNav } from "@/components/dev/DevStudioNav";
import { WeddingTraditions } from "@/components/sections/WeddingTraditions";
import { getAsset } from "@/config/assets";
import {
  enabledRituals,
  weddingRitualsConfig,
} from "@/config/wedding-rituals";

const WIDTHS = [320, 390, 430, 480] as const;

export function RitualsLab() {
  const [width, setWidth] = useState<(typeof WIDTHS)[number]>(390);
  const rituals = enabledRituals();

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <DevStudioNav current="rituals" />

        <header className="mb-6">
          <p className="type-eyebrow text-[var(--text-accent-gold)]">
            Development only · Phase 09
          </p>
          <h1 className="type-hero mt-2">Rituals Laboratory</h1>
          <p className="type-caption mt-2 text-[var(--text-muted)]">
            Production traditions composition. Cultural storytelling only — not a
            confirmed ceremony schedule.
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
            <WeddingTraditions />
          </div>

          <aside className="space-y-4 text-sm">
            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">Enabled rituals</h2>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                {rituals.map((r) => {
                  const art = r.artworkAssetId
                    ? getAsset(r.artworkAssetId)
                    : null;
                  return (
                    <li key={r.id}>
                      {r.englishTitle}
                      <div className="text-[var(--text-muted)]">
                        {r.artworkAssetId ?? "symbolic / mandap"}
                        {r.symbolicArtwork ? " · symbolic" : ""}
                        {art ? " · ready" : ""}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">Missing</h2>
              <ul className="space-y-1 text-xs text-[var(--text-muted)]">
                <li>Authentic mangalyam photograph</li>
                <li>Homam / Agni plate</li>
                <li>Arundhati visual (disabled)</li>
                <li>
                  Optional ritual:{" "}
                  {
                    weddingRitualsConfig.rituals.find(
                      (r) => r.id === "arundhati-darshanam",
                    )?.enabled
                      ? "on"
                      : "off"
                  }
                </li>
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
