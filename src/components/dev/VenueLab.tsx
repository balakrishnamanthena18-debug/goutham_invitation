"use client";

import { useState } from "react";
import { DevStudioNav } from "@/components/dev/DevStudioNav";
import { WeddingVenue } from "@/components/sections/WeddingVenue";
import { weddingConfig } from "@/config/wedding";
import {
  buildGoogleCalendarUrl,
  buildWeddingEventDescription,
  buildWeddingIcs,
} from "@/lib/calendar";
import { venueAddressPlain, venueDirectionsUrl } from "@/lib/venue";
import { getCountdownTargetMs } from "@/lib/wedding-date";

const WIDTHS = [320, 390, 430, 480] as const;

export function VenueLab() {
  const [width, setWidth] = useState<(typeof WIDTHS)[number]>(390);
  const ics = buildWeddingIcs(new Date("2026-01-01T00:00:00Z"));

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <DevStudioNav current="venue" />

        <header className="mb-6">
          <p className="type-eyebrow text-[var(--text-accent-gold)]">
            Development only · Phase 10
          </p>
          <h1 className="type-hero mt-2">Venue Laboratory</h1>
          <p className="type-caption mt-2 text-[var(--text-muted)]">
            Confirmed printed-invitation content. Exact map pin unverified.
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

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div
            className="mx-auto overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-decorative)] shadow-lg"
            style={{ width }}
          >
            <WeddingVenue />
          </div>

          <aside className="space-y-4 text-sm">
            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">Confirmed</h2>
              <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
                <li>
                  {weddingConfig.couple.groom.firstName.en} &{" "}
                  {weddingConfig.couple.bride.firstName.en}
                </li>
                <li>{weddingConfig.muhurtham.startsAt}</li>
                <li>UTC target: {new Date(getCountdownTargetMs()).toISOString()}</li>
                <li>{weddingConfig.venue.name}</li>
                <li>{venueAddressPlain()}</li>
                <li>Pin verified: {String(weddingConfig.venue.exactPinVerified)}</li>
              </ul>
            </section>

            <section className="rounded-md border border-[var(--border-decorative)] bg-white/50 p-3">
              <h2 className="type-editorial mb-2">Maps / Calendar</h2>
              <p className="break-all text-[0.65rem] text-[var(--text-muted)]">
                {venueDirectionsUrl()}
              </p>
              <p className="mt-2 break-all text-[0.65rem] text-[var(--text-muted)]">
                {buildGoogleCalendarUrl()}
              </p>
              <p className="mt-2 text-[0.65rem] text-[var(--text-secondary)]">
                {buildWeddingEventDescription()}
              </p>
              <pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap text-[0.6rem] text-[var(--text-muted)]">
                {ics}
              </pre>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
