"use client";

import { useEffect, useRef } from "react";
import { AudioControl } from "@/components/effects/AudioControl";
import { EntranceAtmosphere } from "@/components/effects/EntranceAtmosphere";
import { EntranceControls } from "@/components/entrance/EntranceControls";
import { EntranceScene } from "@/components/entrance/EntranceScene";
import { EntranceTypography } from "@/components/entrance/EntranceTypography";
import { CinematicSection } from "@/components/sections/CinematicSection";
import type { EntrancePhase } from "@/config/entrance-animation";
import { weddingConfig } from "@/config/wedding";
import { useEntranceAudio } from "@/hooks/useEntranceAudio";
import { useEntranceSequence } from "@/hooks/useEntranceSequence";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export type GrandEntranceProps = {
  /** Fired once when the entrance reaches `entered`. */
  onComplete?: () => void;
  onPhaseChange?: (phase: EntrancePhase) => void;
  /**
   * Temporary post-enter welcome copy — disabled once Divine Blessings owns the reveal.
   */
  showTemporaryWelcome?: boolean;
  /** Register replay so a discreet post-handoff control can restore the entrance. */
  onReplayReady?: (replay: () => void) => void;
  /**
   * When true, entrance is a fixed full-viewport scene that covers the page
   * until the cinematic handoff releases it.
   */
  sceneLocked?: boolean;
};

export function GrandEntrance({
  onComplete,
  onPhaseChange,
  showTemporaryWelcome = true,
  onReplayReady,
  sceneLocked = false,
}: GrandEntranceProps = {}) {
  const reduce = useSafeReducedMotion();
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
    onReplayReady?.(() => {
      emit("replay");
      replay();
    });
  }, [emit, onReplayReady, replay]);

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
      // Scroll unlock is owned by InvitationExperience after handoff — not here.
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

  const handleOpen = () => {
    void open();
  };

  const { groom, bride } = weddingConfig.couple;
  const names = `${groom.firstName.en} & ${bride.firstName.en}`;
  const entered = phase === "entered";
  /** Full swing needs overflow relief; camera dolly re-clips to prevent edge bleed. */
  const doorsSwinging = phase === "preparing" || phase === "opening";
  const doorsLive =
    doorsSwinging || phase === "revealed" || phase === "entering";

  return (
    <CinematicSection
      id="grand-entrance"
      theme="finale"
      minHeight="screen"
      ariaLabel={`Wedding invitation entrance for ${names}`}
      allowOverflow
      className={[
        "entrance-shell",
        sceneLocked ? "entrance-shell--scene-locked" : "",
        doorsLive ? "entrance-shell--doors-live" : "",
        doorsSwinging ? "entrance-shell--doors-swinging" : "",
        phase === "entering" ? "entrance-shell--camera-enter" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="entrance-ambiance" aria-hidden />

      <div className="entrance-stage-frame">
        <EntranceScene
          bindRefs={bindRefs}
          phase={phase}
          reducedMotion={reduce}
          atmosphere={
            <EntranceAtmosphere phase={phase} reducedMotion={reduce} />
          }
        />

        <EntranceTypography ref={typographyRef} active={phase === "closed"} />

        {showTemporaryWelcome ? (
          <div
            ref={welcomeRef}
            className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center"
            style={{ opacity: 0 }}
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
            </div>
          </div>
        ) : (
          <div ref={welcomeRef} className="hidden" aria-hidden />
        )}

        <EntranceControls
          phase={phase}
          onOpen={handleOpen}
          onSkip={skipToEntered}
          busy={busy}
        />

        {playable ? (
          <AudioControl muted={muted} onToggle={toggleMute} />
        ) : null}
      </div>

      <div
        id="entrance-integration-boundary"
        className="sr-only"
        aria-hidden
        suppressHydrationWarning
        data-phase={phase}
        data-complete={entered ? "true" : "false"}
        data-reduced-motion={reduce === true ? "true" : "false"}
        data-scene-locked={sceneLocked ? "true" : "false"}
      />
    </CinematicSection>
  );
}
