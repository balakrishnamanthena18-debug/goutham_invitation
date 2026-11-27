"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AudioControl } from "@/components/effects/AudioControl";
import { IllustratedSacredIntro } from "@/components/intro/IllustratedSacredIntro";
import { RoyalV2Journey } from "@/components/royal-v2/RoyalV2Journey";
import { illustratedIntroConfig } from "@/config/illustrated-intro";
import { royalV2Config, royalV2Assets } from "@/config/royal-v2";
import type { EntrancePhase } from "@/config/entrance-animation";
import { useEntranceAudio } from "@/hooks/useEntranceAudio";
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
  document.documentElement.classList.add("invitation-scroll-locked");
  document.body.classList.add("invitation-scroll-locked");
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
}

function unlockDocumentScroll() {
  document.documentElement.classList.remove("invitation-scroll-locked");
  document.body.classList.remove("invitation-scroll-locked");
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
}

/**
 * Screen 1 is a fixed full-viewport gate.
 * Open Invitation mounts Sacred underneath, dissolves through a warm veil,
 * then unmounts intro — no double-image ghosting, no scroll peek.
 */
export function InvitationExperience() {
  const reduce = useSafeReducedMotion();
  const [introActive, setIntroActive] = useState(true);
  const [downstreamReady, setDownstreamReady] = useState(false);
  const [dissolving, setDissolving] = useState(false);
  const preloadedRef = useRef(false);
  const downstreamPreloadRef = useRef(false);
  const replayRef = useRef<(() => void) | null>(null);
  const crossfadeStartedRef = useRef(false);
  const introGateRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const fadeTweenRef = useRef<gsap.core.Timeline | gsap.core.Tween | null>(
    null,
  );
  const { muted, unlocked, playable, toggleMute, startInvitationMusic } =
    useEntranceAudio();

  useEffect(() => {
    lockDocumentScroll();
    preloadRoyalArt();
    return () => {
      fadeTweenRef.current?.kill();
      unlockDocumentScroll();
    };
  }, []);

  useEffect(() => {
    if (!introActive) return;

    lockDocumentScroll();
    window.scrollTo({ top: 0, behavior: "auto" });

    const block = (event: Event) => {
      event.preventDefault();
    };
    const blockKey = (event: KeyboardEvent) => {
      const keys = [
        "ArrowDown",
        "ArrowUp",
        "PageDown",
        "PageUp",
        "Home",
        "End",
        " ",
      ];
      if (keys.includes(event.key)) event.preventDefault();
    };

    document.addEventListener("wheel", block, { passive: false });
    document.addEventListener("touchmove", block, { passive: false });
    document.addEventListener("keydown", blockKey, { passive: false });

    return () => {
      document.removeEventListener("wheel", block);
      document.removeEventListener("touchmove", block);
      document.removeEventListener("keydown", blockKey);
    };
  }, [introActive]);

  const finishCrossfade = useCallback(() => {
    setDissolving(false);
    setIntroActive(false);
    unlockDocumentScroll();
    window.requestAnimationFrame(() => jumpToSacredInstant());
  }, []);

  const beginCrossfade = useCallback(() => {
    if (crossfadeStartedRef.current) return;
    crossfadeStartedRef.current = true;

    if (!downstreamPreloadRef.current) {
      downstreamPreloadRef.current = true;
      preloadRoyalDownstream();
    }

    setDownstreamReady(true);
    setDissolving(true);
  }, []);

  /** Run dissolve only after Sacred + veil are committed to the DOM. */
  useEffect(() => {
    if (!dissolving || !downstreamReady) return;

    const gate = introGateRef.current;
    const veil = veilRef.current;
    const total = reduce
      ? illustratedIntroConfig.timing.crossfade * 0.42
      : illustratedIntroConfig.timing.crossfade;
    const cover = total * 0.38;
    const reveal = total * 0.62;

    jumpToSacredInstant();
    const raf = window.requestAnimationFrame(() => {
      jumpToSacredInstant();

      if (!gate) {
        finishCrossfade();
        return;
      }

      fadeTweenRef.current?.kill();

      if (!veil) {
        fadeTweenRef.current = gsap.to(gate, {
          opacity: 0,
          duration: total,
          ease: "power2.inOut",
          onComplete: finishCrossfade,
        });
        return;
      }

      gsap.set(veil, { opacity: 0 });
      gsap.set(gate, { opacity: 1 });

      /**
       * Warm dissolve: veil covers → hide intro under veil → unveil Sacred.
       * Avoids muddy double-image of temple + Ganesha at once.
       */
      fadeTweenRef.current = gsap
        .timeline({ onComplete: finishCrossfade })
        .to(veil, {
          opacity: 1,
          duration: cover,
          ease: "power2.inOut",
        })
        .set(gate, { opacity: 0 })
        .to(veil, {
          opacity: 0,
          duration: reveal,
          ease: "power2.out",
        });
    });

    return () => {
      window.cancelAnimationFrame(raf);
    };
  }, [dissolving, downstreamReady, finishCrossfade, reduce]);

  const onPhaseChange = useCallback(
    (phase: EntrancePhase) => {
      if (phase === "preparing" || phase === "opening" || phase === "entering") {
        lockDocumentScroll();
        if (!preloadedRef.current) {
          preloadedRef.current = true;
          preloadRoyalArt();
        }
      }

      if (phase === "entered") {
        beginCrossfade();
      }

      if (phase === "closed") {
        fadeTweenRef.current?.kill();
        crossfadeStartedRef.current = false;
        setDissolving(false);
        setDownstreamReady(false);
        setIntroActive(true);
        if (introGateRef.current) {
          gsap.set(introGateRef.current, { opacity: 1 });
        }
        lockDocumentScroll();
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    },
    [beginCrossfade],
  );

  const onComplete = useCallback(() => {
    beginCrossfade();
  }, [beginCrossfade]);

  const onReplayReady = useCallback((fn: () => void) => {
    replayRef.current = fn;
  }, []);

  const handleReplayEntrance = useCallback(() => {
    fadeTweenRef.current?.kill();
    lockDocumentScroll();
    setIntroActive(true);
    setDownstreamReady(false);
    setDissolving(false);
    crossfadeStartedRef.current = false;
    window.scrollTo({ top: 0, behavior: "auto" });
    window.requestAnimationFrame(() => {
      if (introGateRef.current) {
        gsap.set(introGateRef.current, { opacity: 1 });
      }
      replayRef.current?.();
    });
  }, []);

  return (
    <div
      className="invitation-experience"
      data-scene-locked={introActive ? "true" : "false"}
      data-downstream={downstreamReady ? "ready" : "gated"}
      data-royal-v2="phase-d"
      data-illustrated-v2="stage-b"
      data-entrance-mode="illustrated-grand"
      data-handoff="warm-dissolve"
    >
      {introActive && !downstreamReady ? (
        <div className="entrance-scene-spacer" aria-hidden />
      ) : null}

      {introActive ? (
        <div
          ref={introGateRef}
          className="intro-crossfade-gate"
          data-intro-gate="true"
        >
          <IllustratedSacredIntro
            onComplete={onComplete}
            onPhaseChange={onPhaseChange}
            onReplayReady={onReplayReady}
            onOpenMusic={startInvitationMusic}
            sceneLocked
          />
        </div>
      ) : null}

      {dissolving ? (
        <div
          ref={veilRef}
          className="intro-dissolve-veil"
          data-intro-veil="true"
          aria-hidden
        />
      ) : null}

      {downstreamReady ? (
        <div className="invitation-downstream">
          <RoyalV2Journey onReplayEntrance={handleReplayEntrance} />
        </div>
      ) : null}

      {/* Persistent mute control once invitation music has started */}
      {playable && unlocked ? (
        <div className="invitation-audio-dock" data-invitation-audio="true">
          <AudioControl muted={muted} onToggle={toggleMute} />
        </div>
      ) : null}
    </div>
  );
}
