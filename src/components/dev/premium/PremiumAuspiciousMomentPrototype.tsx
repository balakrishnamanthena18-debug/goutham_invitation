/* eslint-disable @next/next/no-img-element */
"use client";

import { getAsset } from "@/config/assets";
import { dateRevealConfig } from "@/config/date-reveal";
import { weddingConfig } from "@/config/wedding";
import { useWeddingCountdown } from "@/hooks/useWeddingCountdown";
import {
  getWeddingDateParts,
  pad2,
} from "@/lib/wedding-date";

function Unit({ value, label }: { value: string; label: string }) {
  return (
    <div className="premium-heritage__unit">
      <span className="ph-numeral">{value}</span>
      <span className="premium-heritage__unit-label">{label}</span>
    </div>
  );
}

/**
 * Chapter 03 prototype — Auspicious Moment (date plaque + countdown as one chapter).
 * Scratch UX stays production-only; here we show the revealed plaque state.
 */
export function PremiumAuspiciousMomentPrototype({
  nowOverrideMs = null,
}: {
  nowOverrideMs?: number | null;
}) {
  const bg = getAsset(dateRevealConfig.assets.background);
  const frame = getAsset(dateRevealConfig.assets.frame);
  const bgSrc = bg?.variants?.["768"] ?? bg?.optimizedPath ?? null;
  const frameSrc = frame?.optimizedPath ?? null;
  const { phase, parts, mounted } = useWeddingCountdown(nowOverrideMs);
  const dateParts = getWeddingDateParts();
  const time = weddingConfig.muhurtham.timeDisplayEn;

  return (
    <section
      className="premium-heritage__chapter premium-heritage__chapter--dark"
      aria-label="Prototype: The Auspicious Moment"
    >
      <p className="premium-heritage__chapter-label">
        Chapter 03 · The Auspicious Moment
      </p>

      <div className="premium-heritage__plate" aria-hidden>
        {bgSrc ? (
          <img
            src={bgSrc}
            alt=""
            style={{ height: "58%", bottom: "auto", opacity: 0.88 }}
            decoding="async"
          />
        ) : null}
        <div className="premium-heritage__plate-continue--espresso absolute inset-0" />
        <div className="premium-heritage__read--dark-center absolute inset-0" />
      </div>

      <div
        className="premium-heritage__content"
        style={{ gap: "0.65rem", paddingBottom: "1.5rem" }}
      >
        <p className="ph-eyebrow">The Auspicious Moment</p>
        <h2 className="ph-telugu ph-telugu--on-dark" lang="te">
          {dateRevealConfig.copy.teluguHeading}
        </h2>
        <p
          className="ph-hero ph-hero--on-dark"
          style={{ fontStyle: "italic", fontWeight: 500 }}
        >
          Forever begins.
        </p>

        <div className="premium-heritage__rule" aria-hidden>
          <span className="premium-heritage__rule-dot" />
        </div>

        <div className="premium-heritage__plaque" role="img" aria-label="Wedding date plaque">
          {frameSrc ? (
            <img
              src={frameSrc}
              alt=""
              className="premium-heritage__plaque-frame"
              decoding="async"
              draggable={false}
            />
          ) : null}
          <div className="premium-heritage__plaque-inner">
            <p className="premium-heritage__plaque-date">
              {dateParts.dayNum} {dateParts.monthEn}
            </p>
            <p className="premium-heritage__plaque-date" style={{ fontSize: "1.05rem" }}>
              {dateParts.year}
            </p>
            <p className="premium-heritage__plaque-meta">{dateParts.weekdayEn}</p>
            <p className="premium-heritage__plaque-meta" style={{ marginTop: "0.35rem" }}>
              {time}
            </p>
          </div>
        </div>

        <p className="ph-caption ph-caption--on-dark" style={{ marginTop: "0.5rem" }}>
          Our auspicious date
        </p>
      </div>

      {/* Integrated countdown — same chapter, champagne numerals on dark */}
      <div
        className="premium-heritage__content"
        style={{
          paddingTop: "0.25rem",
          paddingBottom: "var(--ph-pad-y)",
          gap: "0.75rem",
          background:
            "linear-gradient(180deg, transparent 0%, rgb(37 21 16 / 0.55) 18%, rgb(37 21 16 / 0.92) 100%)",
        }}
      >
        <p className="ph-eyebrow">Counting down to our Sumuhurtham</p>

        {!mounted ? (
          <div className="premium-heritage__countdown" aria-hidden>
            <Unit value="--" label="Days" />
            <span className="premium-heritage__sep">·</span>
            <Unit value="--" label="Hours" />
            <span className="premium-heritage__sep">·</span>
            <Unit value="--" label="Minutes" />
            <span className="premium-heritage__sep">·</span>
            <Unit value="--" label="Seconds" />
          </div>
        ) : phase === "before" ? (
          <div
            className="premium-heritage__countdown"
            role="timer"
            aria-live="off"
            aria-label={`Countdown: ${parts.days} days, ${parts.hours} hours, ${parts.minutes} minutes, ${parts.seconds} seconds`}
          >
            <Unit value={pad2(parts.days)} label="Days" />
            <span className="premium-heritage__sep" aria-hidden>
              ·
            </span>
            <Unit value={pad2(parts.hours)} label="Hours" />
            <span className="premium-heritage__sep" aria-hidden>
              ·
            </span>
            <Unit value={pad2(parts.minutes)} label="Minutes" />
            <span className="premium-heritage__sep" aria-hidden>
              ·
            </span>
            <Unit value={pad2(parts.seconds)} label="Seconds" />
          </div>
        ) : (
          <p className="ph-body ph-body--on-dark">
            {phase === "wedding-day"
              ? dateRevealConfig.copy.weddingDayMessage
              : dateRevealConfig.copy.afterMessage}
          </p>
        )}

        <p className="ph-body ph-body--on-dark" style={{ marginTop: "0.35rem" }}>
          <strong style={{ color: "var(--ph-ivory)", fontWeight: 600 }}>
            {dateParts.dayNum} {dateParts.monthEn.charAt(0) + dateParts.monthEn.slice(1).toLowerCase()}{" "}
            {dateParts.year}
          </strong>
          <br />
          <span className="ph-caption ph-caption--on-dark">
            {dateParts.weekdayEn} · {time}
          </span>
        </p>

        <button type="button" className="premium-heritage__btn premium-heritage__btn--ghost">
          Save the auspicious date
        </button>
      </div>
    </section>
  );
}
