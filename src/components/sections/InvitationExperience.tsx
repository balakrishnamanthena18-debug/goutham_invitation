"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CinematicHandoff } from "@/components/entrance/CinematicHandoff";
import { RoyalV2Journey } from "@/components/royal-v2/RoyalV2Journey";
import { GrandEntrance } from "@/components/sections/GrandEntrance";
import { entranceAnimation } from "@/config/entrance-animation";
import { royalV2Config, royalV2Assets } from "@/config/royal-v2";
import type { EntrancePhase } from "@/config/entrance-animation";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

function preloadSrc(src: string | null | undefined) {
  if (!src || typeof window === "undefined") return;
  const img = new Image();
  img.decoding = "async";
  img.src = src;
}

function preloadRoyalArt() {
  preloadSrc(royalV2Assets.sacred);
  preloadSrc(royalV2Assets.family);
  preloadSrc(royalV2Assets.couple);
}

function preloadRoyalDownstream() {
  preloadSrc(royalV2Assets.jeelakarra);
  preloadSrc(royalV2Assets.mangalyadharana);
  preloadSrc(royalV2Assets.mangalyam);
  preloadSrc(royalV2Assets.talambralu);
  preloadSrc(royalV2Assets.homam);
  preloadSrc(royalV2Assets.saptapadi);
  preloadSrc(royalV2Assets.date);
  preloadSrc(royalV2Assets.finale);
}

function jumpToSacredInstant() {
  const el = document.getElementById(royalV2Config.sectionIds.sacred);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: "auto" });
}

function lockDocumentScroll() {
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
}

function unlockDocumentScroll() {
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
}

/**
 * Root invitation: fixed cinematic entrance → door open → handoff → Royal V2 journey.
 * Downstream sections stay unmounted until the entrance sequence finishes.
 */
export function InvitationExperience() {
  const reduce = useSafeReducedMotion();
  const [sceneLocked, setSceneLocked] = useState(true);
  const [downstreamReady, setDownstreamReady] = useState(false);
  const [handoffActive, setHandoffActive] = useState(false);
  const preloadedRef = useRef(false);
  const downstreamPreloadRef = useRef(false);
  const replayRef = useRef<(() => void) | null>(null);
  const handoffStartedRef = useRef(false);

  useEffect(() => {
    lockDocumentScroll();
    return () => unlockDocumentScroll();
  }, []);

  const onPhaseChange = useCallback((phase: EntrancePhase) => {
    if (phase === "preparing" || phase === "opening") {
      lockDocumentScroll();
      if (!preloadedRef.current) {
        preloadedRef.current = true;
        preloadRoyalArt();
      }
    }

    if (phase === "entered") {
      if (!downstreamPreloadRef.current) {
        downstreamPreloadRef.current = true;
        preloadRoyalDownstream();
      }
      if (!handoffStartedRef.current) {
        handoffStartedRef.current = true;
        setHandoffActive(true);
      }
    }

    if (phase === "closed") {
      handoffStartedRef.current = false;
      setHandoffActive(false);
      setDownstreamReady(false);
      setSceneLocked(true);
      lockDocumentScroll();
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);

  const onComplete = useCallback(() => {
    if (!downstreamPreloadRef.current) {
      downstreamPreloadRef.current = true;
      preloadRoyalDownstream();
    }
    if (!handoffStartedRef.current) {
      handoffStartedRef.current = true;
      setHandoffActive(true);
    }
  }, []);

  const onHandoffCovered = useCallback(() => {
    setDownstreamReady(true);
    window.requestAnimationFrame(() => {
      jumpToSacredInstant();
      window.requestAnimationFrame(() => jumpToSacredInstant());
    });
  }, []);

  const onHandoffFinished = useCallback(() => {
    setHandoffActive(false);
    setSceneLocked(false);
    unlockDocumentScroll();
    window.requestAnimationFrame(() => jumpToSacredInstant());
  }, []);

  const onReplayReady = useCallback((fn: () => void) => {
    replayRef.current = fn;
  }, []);

  const handleReplayEntrance = useCallback(() => {
    lockDocumentScroll();
    setSceneLocked(true);
    setDownstreamReady(false);
    setHandoffActive(false);
    handoffStartedRef.current = false;
    window.scrollTo({ top: 0, behavior: "auto" });
    replayRef.current?.();
  }, []);

  const handoffMs = reduce
    ? entranceAnimation.handoffReducedMs + 220
    : entranceAnimation.handoffDurationMs + 380;

  return (
    <div
      className="invitation-experience"
      data-scene-locked={sceneLocked ? "true" : "false"}
      data-downstream={downstreamReady ? "ready" : "gated"}
      data-royal-v2="phase-d"
      data-illustrated-v2="stage-b"
    >
      {sceneLocked ? (
        <div className="entrance-scene-spacer" aria-hidden />
      ) : null}

      <GrandEntrance
        showTemporaryWelcome={false}
        onComplete={onComplete}
        onPhaseChange={onPhaseChange}
        onReplayReady={onReplayReady}
        sceneLocked={sceneLocked}
      />

      <CinematicHandoff
        active={handoffActive}
        reducedMotion={reduce}
        durationMs={handoffMs}
        onCovered={onHandoffCovered}
        onFinished={onHandoffFinished}
      />

      {downstreamReady ? (
        <div className="invitation-downstream">
          <RoyalV2Journey onReplayEntrance={handleReplayEntrance} />
        </div>
      ) : null}
    </div>
  );
}
