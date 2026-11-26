"use client";

import { useEffect, useId, useRef } from "react";
import { motion } from "motion/react";
import { BlessingScene } from "@/components/blessings/BlessingScene";
import { CoupleNameReveal } from "@/components/blessings/CoupleNameReveal";
import { GaneshaReveal } from "@/components/blessings/GaneshaReveal";
import { SacredInvocation } from "@/components/blessings/SacredInvocation";
import { WeddingAnnouncement } from "@/components/blessings/WeddingAnnouncement";
import { CinematicSection } from "@/components/sections/CinematicSection";
import { ScrollIndicator } from "@/components/shared/ScrollIndicator";
import { SafeAreaContainer } from "@/components/shared/SafeAreaContainer";
import { blessingsConfig } from "@/config/blessings";
import { weddingConfig } from "@/config/wedding";
import { layerStyle } from "@/config/layers";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import {
  dispatchBlessingsReady,
  dispatchBlessingsRevealComplete,
} from "@/lib/blessings-events";

export function DivineBlessings({
  active,
  revealKey = 0,
  onReplayEntrance,
}: {
  /** True after entrance reaches `entered`. */
  active: boolean;
  /** Bump on entrance replay to remount reveal animations. */
  revealKey?: number;
  /** Discreet replay — restored after cinematic handoff settles. */
  onReplayEntrance?: () => void;
}) {
  const reduce = useSafeReducedMotion();
  const headingId = useId();
  const completedRef = useRef(false);
  const { groom, bride } = weddingConfig.couple;
  const names = `${groom.firstName.en} & ${bride.firstName.en}`;

  useEffect(() => {
    if (!active) {
      completedRef.current = false;
      return;
    }
    dispatchBlessingsReady(Boolean(reduce));

    const totalMs = reduce
      ? 400
      : Math.round(
          (0.5 +
            blessingsConfig.timing.ganesha +
            blessingsConfig.timing.invocation +
            blessingsConfig.timing.names +
            blessingsConfig.timing.announcement +
            0.5) *
            1000,
        );

    const t = window.setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      dispatchBlessingsRevealComplete();
      document.getElementById(headingId)?.focus({ preventScroll: true });
    }, totalMs);

    return () => window.clearTimeout(t);
  }, [active, headingId, reduce, revealKey]);

  const goToDateBoundary = () => {
    if (!blessingsConfig.showDateNavigation) return;
    document.getElementById(blessingsConfig.dateSectionId)?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <CinematicSection
      id={blessingsConfig.sectionId}
      theme="finale"
      minHeight="screen"
      ariaLabel={`Divine blessings for ${names}`}
      className="blessings-shell"
    >
      <div className="blessings-ambiance" aria-hidden />
      <div className="blessings-stage-frame">
        <BlessingScene priority={active} />

        <div
          className="relative"
          style={layerStyle("mainContent")}
        >
          <SafeAreaContainer className="flex min-h-dvh flex-col px-5 pb-10 pt-6">
            <motion.div
              key={revealKey}
              className="flex flex-1 flex-col items-center"
              initial={{ opacity: 0 }}
              animate={active ? { opacity: 1 } : { opacity: 0 }}
              transition={{
                duration: reduce ? 0.2 : blessingsConfig.timing.settle,
                ease: [0.22, 1, 0.36, 1],
              }}
              aria-hidden={!active}
            >
              <div className="mt-[clamp(0.35rem,2.2vh,1rem)] w-full">
                <GaneshaReveal active={active} delay={0.5} />
              </div>

              <div className="mt-[clamp(0.65rem,2.2vh,1.25rem)] w-full">
                <SacredInvocation active={active} delay={1.0} />
              </div>

              <h2 id={headingId} tabIndex={-1} className="sr-only">
                Divine blessings for {names}
              </h2>

              <div className="mt-[clamp(0.85rem,2.8vh,1.6rem)] w-full">
                <CoupleNameReveal active={active} delay={1.6} />
              </div>

              <div className="mt-[clamp(0.75rem,2.5vh,1.4rem)] w-full">
                <WeddingAnnouncement active={active} delay={2.5} />
              </div>

              <div className="mt-auto flex flex-col items-center gap-3 pt-5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={active ? { opacity: 1 } : { opacity: 0 }}
                  transition={{
                    duration: reduce ? 0.15 : blessingsConfig.timing.scrollCue,
                    delay: reduce ? 0 : 3.0,
                  }}
                >
                  {blessingsConfig.showDateNavigation ? (
                    <ScrollIndicator
                      label="Reveal our date"
                      onActivate={goToDateBoundary}
                      className="text-[var(--color-dark-gold)]"
                    />
                  ) : (
                    <span
                      className="inline-flex flex-col items-center gap-0.5 text-[var(--color-dark-gold)]/70"
                      aria-hidden
                    >
                      <span className="block h-1.5 w-1.5 rotate-45 border-b border-r border-current" />
                      <span className="block h-1.5 w-1.5 -mt-1 rotate-45 border-b border-r border-current" />
                    </span>
                  )}
                </motion.div>

                {onReplayEntrance ? (
                  <motion.button
                    type="button"
                    className="type-caption text-[var(--color-muted-brown)] underline-offset-4 hover:text-[var(--color-dark-gold)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                    onClick={onReplayEntrance}
                    aria-label="Replay the entrance"
                    initial={{ opacity: 0 }}
                    animate={active ? { opacity: 1 } : { opacity: 0 }}
                    transition={{
                      duration: reduce ? 0.15 : 0.35,
                      delay: reduce ? 0 : 3.25,
                    }}
                  >
                    Replay entrance
                  </motion.button>
                ) : null}
              </div>
            </motion.div>
          </SafeAreaContainer>
        </div>
      </div>
    </CinematicSection>
  );
}
