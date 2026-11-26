"use client";

import { motion } from "motion/react";
import { AddToCalendarButton } from "@/components/interactive/AddToCalendarButton";
import { CinematicSection } from "@/components/sections/CinematicSection";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { SafeAreaContainer } from "@/components/shared/SafeAreaContainer";
import { TeluguText } from "@/components/shared/TeluguText";
import { dateRevealConfig } from "@/config/date-reveal";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { useWeddingCountdown } from "@/hooks/useWeddingCountdown";
import {
  coupleDisplayNames,
  getWeddingDateParts,
  pad2,
} from "@/lib/wedding-date";

function Unit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex min-w-[4.25rem] flex-col items-center px-1">
      <span
        className="tabular-nums text-[clamp(1.85rem,7vw,2.75rem)] leading-none text-[var(--color-royal-kumkum)]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {value}
      </span>
      <span className="type-eyebrow mt-2 tracking-[0.22em] text-[var(--color-dark-gold)]">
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

  return (
    <CinematicSection
      id={countdownSectionId}
      theme="finale"
      minHeight="comfortable"
      ariaLabel="Wedding countdown"
      className="date-reveal-shell"
    >
      <div className="date-reveal-ambiance" aria-hidden />
      <div className="date-reveal-stage-frame relative mx-auto">
        <SafeAreaContainer className="flex flex-col items-center px-5 py-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            animate={
              visible ? { opacity: 1, y: 0 } : { opacity: 0.35, y: reduce ? 0 : 8 }
            }
            transition={{ duration: reduce ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-md"
            aria-hidden={!visible}
          >
            <p className="type-eyebrow tracking-[0.28em] text-[var(--color-dark-gold)]">
              {copy.countdownEyebrow}
            </p>
            <h2
              className="mt-3 text-[clamp(1.75rem,6vw,2.4rem)] text-[var(--color-royal-kumkum)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {copy.countdownHeading}
            </h2>

            <GoldDivider variant="lotus" tone="gold" className="mx-auto mt-5 opacity-90" />

            {!mounted ? (
              <div className="mt-8 flex justify-center gap-2" aria-hidden>
                <Unit value="--" label="DAYS" />
                <Unit value="--" label="HOURS" />
                <Unit value="--" label="MINUTES" />
                <Unit value="--" label="SECONDS" />
              </div>
            ) : phase === "before" ? (
              <>
                <p className="type-caption mt-5 text-[var(--color-muted-brown)]">
                  {copy.countdownUntil}
                </p>
                <div
                  className="mt-6 flex flex-wrap items-start justify-center gap-y-4"
                  role="timer"
                  aria-live="off"
                  aria-label={`Countdown: ${parts.days} days, ${parts.hours} hours, ${parts.minutes} minutes, ${parts.seconds} seconds`}
                >
                  <Unit value={pad2(parts.days)} label="DAYS" />
                  <span
                    className="mt-2 text-[1.5rem] text-[var(--color-dark-gold)]"
                    aria-hidden
                  >
                    ·
                  </span>
                  <Unit value={pad2(parts.hours)} label="HOURS" />
                  <span
                    className="mt-2 text-[1.5rem] text-[var(--color-dark-gold)]"
                    aria-hidden
                  >
                    ·
                  </span>
                  <Unit value={pad2(parts.minutes)} label="MINUTES" />
                  <span
                    className="mt-2 text-[1.5rem] text-[var(--color-dark-gold)]"
                    aria-hidden
                  >
                    ·
                  </span>
                  <Unit value={pad2(parts.seconds)} label="SECONDS" />
                </div>
              </>
            ) : phase === "wedding-day" ? (
              <p
                className="mt-8 text-[clamp(1.35rem,5vw,1.85rem)] text-[var(--color-royal-kumkum)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {copy.weddingDayMessage}
              </p>
            ) : (
              <p
                className="mt-8 text-[clamp(1.35rem,5vw,1.85rem)] text-[var(--color-royal-kumkum)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {copy.afterMessage}
              </p>
            )}

            <p className="type-editorial mt-8 text-[var(--color-rosewood)]">
              {`${dateParts.weekdayEn.charAt(0)}${dateParts.weekdayEn.slice(1).toLowerCase()} · ${dateParts.displayEn}`}
            </p>
            <p className="type-caption mt-1 text-[var(--color-muted-brown)]">
              {coupleDisplayNames()}
            </p>

            <TeluguText
              as="p"
              variant="body"
              className="mt-4 text-[var(--color-rosewood)]"
            >
              {copy.countdownTelugu}
            </TeluguText>

            <div className="mt-8">
              <AddToCalendarButton />
            </div>
          </motion.div>
        </SafeAreaContainer>
      </div>
    </CinematicSection>
  );
}
