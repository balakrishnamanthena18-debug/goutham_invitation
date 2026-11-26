"use client";

import { motion } from "motion/react";
import { AddToCalendarButton } from "@/components/interactive/AddToCalendarButton";
import { CinematicSection } from "@/components/sections/CinematicSection";
import { SafeAreaContainer } from "@/components/shared/SafeAreaContainer";
import { dateRevealConfig } from "@/config/date-reveal";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { useWeddingCountdown } from "@/hooks/useWeddingCountdown";
import {
  getWeddingDateParts,
  pad2,
} from "@/lib/wedding-date";
import { weddingConfig } from "@/config/wedding";

function Unit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex min-w-[4.1rem] flex-col items-center px-1">
      <span
        className="countdown-numeral tabular-nums text-[clamp(2.1rem,8vw,3.1rem)] leading-none"
        style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
      >
        {value}
      </span>
      <span className="countdown-unit-label type-eyebrow mt-2 tracking-[0.2em]">
        {label}
      </span>
    </div>
  );
}

export function WeddingCountdown({
  visible,
  nowOverrideMs = null,
}: {
  visible: boolean;
  /** Dev/lab only — freeze clock for deterministic previews. */
  nowOverrideMs?: number | null;
}) {
  const reduce = useSafeReducedMotion();
  const { phase, parts, mounted } = useWeddingCountdown(nowOverrideMs);
  const { copy, countdownSectionId } = dateRevealConfig;
  const dateParts = getWeddingDateParts();
  const time = weddingConfig.muhurtham.timeDisplayEn;

  return (
    <CinematicSection
      id={countdownSectionId}
      theme="finale"
      minHeight="comfortable"
      ariaLabel="Wedding countdown"
      className="countdown-on-dark"
    >
      <div className="date-reveal-stage-frame relative mx-auto">
        <SafeAreaContainer className="flex flex-col items-center px-5 py-12 text-center">
          <motion.div
            initial={false}
            animate={
              visible
                ? { opacity: 1, y: 0 }
                : { opacity: 1, y: 0 }
            }
            transition={{ duration: reduce ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-md"
            style={{ opacity: visible ? 1 : 1 }}
          >
            <h2
              className="countdown-heading text-[clamp(1.55rem,5.5vw,2.1rem)]"
              style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
            >
              Counting down to our Sumuhurtham
            </h2>

            <div
              className="mx-auto mt-5 flex w-40 items-center gap-2"
              aria-hidden
            >
              <span className="h-px flex-1 bg-[color-mix(in_srgb,var(--color-antique-gold)_55%,transparent)]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-antique-gold)]" />
              <span className="h-px flex-1 bg-[color-mix(in_srgb,var(--color-antique-gold)_55%,transparent)]" />
            </div>

            {!mounted ? (
              <div className="mt-8 flex justify-center gap-1" aria-hidden>
                <Unit value="--" label="DAYS" />
                <span className="mt-2 text-[1.25rem] text-[var(--color-antique-gold)]">·</span>
                <Unit value="--" label="HOURS" />
                <span className="mt-2 text-[1.25rem] text-[var(--color-antique-gold)]">·</span>
                <Unit value="--" label="MINUTES" />
                <span className="mt-2 text-[1.25rem] text-[var(--color-antique-gold)]">·</span>
                <Unit value="--" label="SECONDS" />
              </div>
            ) : phase === "before" ? (
              <div
                className="mt-8 flex flex-wrap items-start justify-center gap-y-3"
                role="timer"
                aria-live="off"
                aria-label={`Countdown: ${parts.days} days, ${parts.hours} hours, ${parts.minutes} minutes, ${parts.seconds} seconds`}
              >
                <Unit value={pad2(parts.days)} label="DAYS" />
                <span className="mt-2 text-[1.25rem] text-[var(--color-antique-gold)]" aria-hidden>·</span>
                <Unit value={pad2(parts.hours)} label="HOURS" />
                <span className="mt-2 text-[1.25rem] text-[var(--color-antique-gold)]" aria-hidden>·</span>
                <Unit value={pad2(parts.minutes)} label="MINUTES" />
                <span className="mt-2 text-[1.25rem] text-[var(--color-antique-gold)]" aria-hidden>·</span>
                <Unit value={pad2(parts.seconds)} label="SECONDS" />
              </div>
            ) : (
              <p
                className="countdown-heading mt-8 text-[clamp(1.25rem,4.5vw,1.65rem)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {phase === "wedding-day"
                  ? copy.weddingDayMessage
                  : copy.afterMessage}
              </p>
            )}

            <p className="mt-8 text-[clamp(1.05rem,3.5vw,1.25rem)] text-[var(--color-silk-ivory)]" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
              {dateParts.dayNum}{" "}
              {dateParts.monthEn.charAt(0) + dateParts.monthEn.slice(1).toLowerCase()}{" "}
              {dateParts.year}
            </p>
            <p className="type-caption mt-1 tracking-[0.08em]">
              {dateParts.weekdayEn} · {time}
            </p>

            <div className="mt-8">
              <AddToCalendarButton />
            </div>
          </motion.div>
        </SafeAreaContainer>
      </div>
    </CinematicSection>
  );
}
