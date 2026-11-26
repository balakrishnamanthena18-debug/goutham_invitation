"use client";

import { useRef, useState } from "react";
import { DevStudioNav } from "@/components/dev/DevStudioNav";
import { WeddingCountdown } from "@/components/sections/WeddingCountdown";
import { WeddingDateReveal } from "@/components/sections/WeddingDateReveal";
import { dateRevealConfig } from "@/config/date-reveal";
import { getAsset } from "@/config/assets";
import {
  buildGoogleCalendarUrl,
  buildWeddingIcs,
} from "@/lib/calendar";
import {
  WEDDING_DAY_START_UTC,
  getCountdownPhase,
  getCountdownParts,
} from "@/lib/wedding-date";
import type { useScratchReveal } from "@/hooks/useScratchReveal";

const WIDTHS = [320, 390, 430, 480] as const;

type ScratchApi = ReturnType<typeof useScratchReveal>;

export function DateRevealLab() {
  const [width, setWidth] = useState<(typeof WIDTHS)[number]>(390);
  const [key, setKey] = useState(0);
  const apiRef = useRef<ScratchApi | null>(null);
  const [nowOverride, setNowOverride] = useState<number | null>(null);

  const bg = getAsset(dateRevealConfig.assets.background);
  const frame = getAsset(dateRevealConfig.assets.frame);
  const ics = buildWeddingIcs(new Date("2026-01-01T00:00:00Z"));
  const before = Date.parse(WEDDING_DAY_START_UTC) - 8 * 86400000 - 6 * 3600000 - 24 * 60000 - 18000;
  const during = Date.parse(WEDDING_DAY_START_UTC) + 3600000;
  const after = Date.parse("2026-12-04T18:30:00.000Z") + 3600000; // after wedding-day end

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <DevStudioNav current="date" />

        <header className="mb-6">
          <p className="type-eyebrow text-[var(--text-accent-gold)]">
            Development only · Phase 06
          </p>
          <h1 className="type-hero mt-2">Date Reveal Laboratory</h1>
          <p className="type-caption mt-2 text-[var(--text-muted)]">
            Scratch, countdown, and calendar diagnostics — production homepage
            art direction unchanged by lab controls.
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
              apiRef.current?.reset();
              setKey((k) => k + 1);
            }}
          >
            Reset scratch
          </button>
          <button
            type="button"
            className="rounded-md border border-gold/55 px-3 py-1.5 text-xs"
            onClick={() => setNowOverride(before)}
          >
            Clock: before
          </button>
          <button
            type="button"
            className="rounded-md border border-gold/55 px-3 py-1.5 text-xs"
            onClick={() => setNowOverride(during)}
          >
            Clock: wedding day
          </button>
          <button
            type="button"
            className="rounded-md border border-gold/55 px-3 py-1.5 text-xs"
            onClick={() => setNowOverride(after)}
          >
            Clock: after
          </button>
          <button
            type="button"
            className="rounded-md border border-gold/55 px-3 py-1.5 text-xs"
            onClick={() => setNowOverride(null)}
          >
            Clock: live
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div
            className="mx-auto overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-decorative)] shadow-lg"
            style={{ width }}
          >
            <WeddingDateReveal
              key={key}
              showLabProgress
              scratchApiRef={apiRef}
            />
            <WeddingCountdown
              visible
              nowOverrideMs={nowOverride}
            />
          </div>

          <aside className="space-y-4 text-sm">
            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">Assets</h2>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                <li>
                  Background: {dateRevealConfig.assets.background}
                  <span className="mt-1 block text-[var(--text-muted)]">
                    {bg?.sourceFilename}
                  </span>
                </li>
                <li>
                  Frame: {dateRevealConfig.assets.frame}
                  <span className="mt-1 block text-[var(--text-muted)]">
                    {frame?.sourceFilename}
                  </span>
                </li>
                <li>
                  Threshold:{" "}
                  {(dateRevealConfig.scratch.revealThreshold * 100).toFixed(0)}%
                </li>
              </ul>
            </section>

            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">Countdown samples</h2>
              <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
                <li>
                  Before: {getCountdownPhase(before)} ·{" "}
                  {getCountdownParts(before).days}d
                </li>
                <li>During: {getCountdownPhase(during)}</li>
                <li>After: {getCountdownPhase(after)}</li>
              </ul>
            </section>

            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">Google Calendar</h2>
              <a
                className="break-all text-xs text-[var(--color-royal-kumkum)] underline"
                href={buildGoogleCalendarUrl()}
                target="_blank"
                rel="noreferrer"
              >
                Open URL
              </a>
            </section>

            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">ICS preview</h2>
              <pre className="max-h-48 overflow-auto whitespace-pre-wrap text-[10px] text-[var(--text-muted)]">
                {ics}
              </pre>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
