"use client";

import { useState } from "react";
import { DevStudioNav } from "@/components/dev/DevStudioNav";
import { DivineBlessings } from "@/components/sections/DivineBlessings";
import { getAsset } from "@/config/assets";
import { blessingsConfig } from "@/config/blessings";

const WIDTHS = [320, 360, 390, 430, 480] as const;

export function BlessingsLab() {
  const [width, setWidth] = useState<(typeof WIDTHS)[number]>(390);
  const [active, setActive] = useState(true);
  const [key, setKey] = useState(0);
  const [reducePreview, setReducePreview] = useState(false);

  const bg = getAsset(blessingsConfig.assets.background);
  const ganesha = getAsset(blessingsConfig.assets.ganesha);

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <DevStudioNav current="blessings" />

        <header className="mb-6">
          <p className="type-eyebrow text-[var(--text-accent-gold)]">
            Development only · Phase 05
          </p>
          <h1 className="type-hero mt-2">Blessings Laboratory</h1>
          <p className="type-caption mt-2 text-[var(--text-muted)]">
            Production composition preview. Does not change the guest homepage
            art direction.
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
          <button
            type="button"
            className="rounded-md border border-gold/55 px-3 py-1.5 text-xs"
            onClick={() => {
              setActive(false);
              window.setTimeout(() => {
                setKey((k) => k + 1);
                setActive(true);
              }, 80);
            }}
          >
            Replay reveal
          </button>
          <label className="flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={reducePreview}
              onChange={(e) => setReducePreview(e.target.checked)}
            />
            Force inactive dim (manual)
          </label>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div
            className="mx-auto overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-decorative)] shadow-lg"
            style={{ width }}
          >
            <DivineBlessings
              key={key}
              active={reducePreview ? false : active}
              revealKey={key}
            />
          </div>

          <aside className="space-y-4 text-sm">
            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">Assets</h2>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                <li>
                  Background: {blessingsConfig.assets.background}
                  <span className="mt-1 block text-[var(--text-muted)]">
                    {bg?.sourceFilename}
                  </span>
                </li>
                <li>
                  Ganesha: {blessingsConfig.assets.ganesha}
                  <span className="mt-1 block text-[var(--text-muted)]">
                    {ganesha?.sourceFilename} ·{" "}
                    {ganesha?.transparency ?? "unknown"}
                  </span>
                </li>
              </ul>
            </section>

            {ganesha?.optimizedPath ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={ganesha.optimizedPath}
                alt={ganesha.alt}
                className="mx-auto max-h-48 w-auto object-contain rounded-md border border-[var(--border-decorative)] bg-[var(--color-royal-plum)] p-3"
              />
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  );
}
