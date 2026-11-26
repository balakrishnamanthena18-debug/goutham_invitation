"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { AudioControl } from "@/components/effects/AudioControl";
import { EntranceAtmosphere } from "@/components/effects/EntranceAtmosphere";
import { EntranceControls } from "@/components/entrance/EntranceControls";
import { EntranceScene } from "@/components/entrance/EntranceScene";
import { EntranceTypography } from "@/components/entrance/EntranceTypography";
import { CinematicSection } from "@/components/sections/CinematicSection";
import type { EntrancePhase } from "@/config/entrance-animation";
import { layerStyle } from "@/config/layers";
import { weddingConfig } from "@/config/wedding";
import { useEntranceAudio } from "@/hooks/useEntranceAudio";
import { useEntranceSequence } from "@/hooks/useEntranceSequence";

export type GrandEntranceProps = {
  /** Fired once when the entrance reaches `entered` (Phase 05 hook). */
  onComplete?: () => void;
  onPhaseChange?: (phase: EntrancePhase) => void;
  /**
   * Temporary post-enter welcome copy until Phase 05 mounts Ganesha blessings.
   * Keep true during 04E; Phase 05 can pass false and render after the section.
   */
  showTemporaryWelcome?: boolean;
};

export function GrandEntrance({
  onComplete,
  onPhaseChange,
  showTemporaryWelcome = true,
}: GrandEntranceProps = {}) {
  const reduce = useReducedMotion();
  const typographyRef = useRef<HTMLDivElement>(null);
  const welcomeRef = useRef<HTMLDivElement>(null);
  const prevPhase = useRef<EntrancePhase>("closed");
  const {
    phase,
    busy,
    open,
    replay,
    skipToEntered,
    bindRefs,
    showWelcome,
  } = useEntranceSequence(reduce, { onComplete, onPhaseChange });

  const { muted, playable, unlock, toggleMute, emit } = useEntranceAudio();

  useEffect(() => {
    bindRefs({
      typography: typographyRef.current,
      welcome: welcomeRef.current,
    });
  }, [bindRefs, phase]);

  useEffect(() => {
    const prev = prevPhase.current;
    if (phase === "preparing" && prev === "closed") {
      unlock();
      emit("invitation-activation");
    }
    if (phase === "opening" && prev !== "opening") {
      emit("door-opening");
    }
    if (phase === "revealed" && prev !== "revealed") {
      emit("doorway-revealed");
    }
    if (phase === "entered" && prev !== "entered") {
      emit("mandap-entered");
      // Restore document scroll for Phase 05 content below / after entrance.
      document.documentElement.style.overflow = "";
      window.requestAnimationFrame(() => {
        const replayBtn = document.querySelector<HTMLButtonElement>(
          '[aria-label="Replay the entrance"]',
        );
        replayBtn?.focus({ preventScroll: true });
      });
    }
    if (phase === "closed" && prev === "entered") {
      window.requestAnimationFrame(() => {
        const openBtn = document.querySelector<HTMLButtonElement>(
          '[aria-label="Open the wedding invitation"]',
        );
        openBtn?.focus({ preventScroll: true });
      });
    }
    prevPhase.current = phase;
  }, [emit, phase, unlock]);

  const handleReplay = () => {
    emit("replay");
    replay();
  };

  const handleOpen = () => {
    void open();
  };

  const { groom, bride } = weddingConfig.couple;
  const names = `${groom.firstName.en} & ${bride.firstName.en}`;
  const entered = phase === "entered";

  return (
    <CinematicSection
      id="grand-entrance"
      theme="finale"
      minHeight="screen"
      ariaLabel={`Wedding invitation entrance for ${names}`}
      className="entrance-shell"
    >
      <div className="entrance-ambiance" aria-hidden />

      <div className="entrance-stage-frame">
        <EntranceScene
          bindRefs={bindRefs}
          atmosphere={
            <EntranceAtmosphere phase={phase} reducedMotion={reduce} />
          }
        />

        <EntranceTypography ref={typographyRef} active={phase === "closed"} />

        {showTemporaryWelcome ? (
          <div
            ref={welcomeRef}
            className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center"
            style={{
              ...layerStyle("mainContent"),
              opacity: 0,
            }}
            aria-live="polite"
            aria-hidden={!showWelcome}
          >
            <div className="entrance-copy-panel max-w-[18rem]">
              <p className="type-eyebrow tracking-[0.28em] text-[var(--color-pale-gold)]">
                Welcome
              </p>
              <p className="type-couple mt-3 text-[var(--color-silk-ivory)]">
                {names}
              </p>
              <p className="type-caption mt-4 text-[var(--color-champagne)]">
                A sacred journey begins.
              </p>
            </div>
          </div>
        ) : (
          <div ref={welcomeRef} className="hidden" aria-hidden />
        )}

        <EntranceControls
          phase={phase}
          onOpen={handleOpen}
          onReplay={handleReplay}
          onSkip={skipToEntered}
          busy={busy}
        />

        {playable ? (
          <AudioControl muted={muted} onToggle={toggleMute} />
        ) : null}
      </div>

      {/* Integration sentinel for Phase 05 — not guest-facing chrome */}
      <div
        id="entrance-integration-boundary"
        className="sr-only"
        aria-hidden
        suppressHydrationWarning
        data-phase={phase}
        data-complete={entered ? "true" : "false"}
        data-reduced-motion={reduce === true ? "true" : "false"}
      />
    </CinematicSection>
  );
}
