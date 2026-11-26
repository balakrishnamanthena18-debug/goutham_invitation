"use client";

import { useEffect, useRef } from "react";
import { AudioControl } from "@/components/effects/AudioControl";
import { CourtyardControls } from "@/components/courtyard/CourtyardControls";
import { CourtyardScene } from "@/components/courtyard/CourtyardScene";
import { CourtyardTypography } from "@/components/courtyard/CourtyardTypography";
import { CinematicSection } from "@/components/sections/CinematicSection";
import type { EntrancePhase } from "@/config/entrance-animation";
import { courtyardToEntrancePhase } from "@/config/courtyard-entrance";
import { weddingConfig } from "@/config/wedding";
import { useCourtyardSequence } from "@/hooks/useCourtyardSequence";
import { useEntranceAudio } from "@/hooks/useEntranceAudio";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export type TempleCourtyardEntranceProps = {
  onComplete?: () => void;
  onPhaseChange?: (phase: EntrancePhase) => void;
  onReplayReady?: (replay: () => void) => void;
  sceneLocked?: boolean;
};

/**
 * Production opening — Grand Temple Courtyard camera journey.
 * Wooden-door entrance remains in the repo for rollback but is inactive here.
 */
export function TempleCourtyardEntrance({
  onComplete,
  onPhaseChange,
  onReplayReady,
  sceneLocked = false,
}: TempleCourtyardEntranceProps = {}) {
  const reduce = useSafeReducedMotion();
  const typographyRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const prevPhase = useRef(courtyardToEntrancePhase("idle"));

  const { phase, busy, open, replay, skipToEntered, bindRefs, entrancePhase } =
    useCourtyardSequence(reduce, { onComplete, onPhaseChange });

  const { muted, playable, unlock, toggleMute, emit } = useEntranceAudio();

  useEffect(() => {
    bindRefs({
      typography: typographyRef.current,
      controls: controlsRef.current,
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
    const mapped = entrancePhase;
    if (mapped === "preparing" && prev === "closed") {
      unlock();
      emit("invitation-activation");
    }
    if (mapped === "opening" && prev !== "opening") {
      emit("door-opening");
    }
    if (mapped === "revealed" && prev !== "revealed") {
      emit("doorway-revealed");
    }
    if (mapped === "entered" && prev !== "entered") {
      emit("mandap-entered");
    }
    if (mapped === "closed" && prev === "entered") {
      window.requestAnimationFrame(() => {
        document
          .querySelector<HTMLButtonElement>(
            '[aria-label="Open the wedding invitation"]',
          )
          ?.focus({ preventScroll: true });
      });
    }
    prevPhase.current = mapped;
  }, [emit, entrancePhase, unlock]);

  const { groom, bride } = weddingConfig.couple;
  const names = `${groom.firstName.en} & ${bride.firstName.en}`;
  const journeying =
    phase === "preparing" ||
    phase === "journeying" ||
    phase === "approaching" ||
    phase === "transitioning";

  return (
    <CinematicSection
      id="grand-entrance"
      theme="finale"
      minHeight="screen"
      ariaLabel={`Wedding invitation entrance for ${names}`}
      allowOverflow
      className={[
        "entrance-shell",
        "courtyard-shell",
        sceneLocked ? "entrance-shell--scene-locked" : "",
        journeying ? "courtyard-shell--journeying" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="entrance-stage-frame courtyard-stage-frame">
        <CourtyardScene
          bindRefs={bindRefs}
          phase={phase}
          reducedMotion={reduce}
        />

        <CourtyardTypography
          ref={typographyRef}
          active={phase === "idle"}
        />

        <CourtyardControls
          ref={controlsRef}
          phase={phase}
          onOpen={() => void open()}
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
        data-phase={entrancePhase}
        data-courtyard-phase={phase}
        data-complete={phase === "entered" ? "true" : "false"}
        data-reduced-motion={reduce === true ? "true" : "false"}
        data-scene-locked={sceneLocked ? "true" : "false"}
        data-entrance-mode="temple-courtyard"
      />
    </CinematicSection>
  );
}
