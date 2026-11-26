"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { AudioControl } from "@/components/effects/AudioControl";
import { IntroLivingLayers } from "@/components/intro/IntroLivingLayers";
import { IntroMugguCeremony } from "@/components/intro/IntroMugguCeremony";
import { ElegantButton } from "@/components/shared/ElegantButton";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { SafeAreaContainer } from "@/components/shared/SafeAreaContainer";
import { TeluguText } from "@/components/shared/TeluguText";
import { WeddingMonogram } from "@/components/shared/WeddingMonogram";
import { CinematicSection } from "@/components/sections/CinematicSection";
import type { EntrancePhase } from "@/config/entrance-animation";
import {
  illustratedIntroConfig as cfg,
  introToEntrancePhase,
  type IllustratedIntroPhase,
} from "@/config/illustrated-intro";
import { weddingConfig } from "@/config/wedding";
import { useEntranceAudio } from "@/hooks/useEntranceAudio";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import {
  dispatchEntranceComplete,
  dispatchEntrancePhase,
} from "@/lib/entrance-events";

export type IllustratedSacredIntroProps = {
  onComplete?: () => void;
  onPhaseChange?: (phase: EntrancePhase) => void;
  onReplayReady?: (replay: () => void) => void;
  sceneLocked?: boolean;
};

/**
 * Screen 1 — grand temple arrival.
 * Open Invitation → Screen 1 vanishes → muggu alone → Screen 2.
 */
export function IllustratedSacredIntro({
  onComplete,
  onPhaseChange,
  onReplayReady,
  sceneLocked = false,
}: IllustratedSacredIntroProps = {}) {
  const reduce = useSafeReducedMotion();
  const [phase, setPhase] = useState<IllustratedIntroPhase>("idle");
  const [busy, setBusy] = useState(false);
  const [sceneVisible, setSceneVisible] = useState(true);
  const [mugguActive, setMugguActive] = useState(false);
  const mediaRef = useRef<HTMLDivElement>(null);
  const chromeRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const phaseRef = useRef<IllustratedIntroPhase>("idle");
  const handoffStartedRef = useRef(false);
  const { muted, playable, unlock, toggleMute, emit } = useEntranceAudio();

  const setPhaseSafe = useCallback(
    (next: IllustratedIntroPhase) => {
      phaseRef.current = next;
      setPhase(next);
      const mapped = introToEntrancePhase(next);
      dispatchEntrancePhase(mapped);
      onPhaseChange?.(mapped);
      if (next === "entered" && !completedRef.current) {
        completedRef.current = true;
        dispatchEntranceComplete(Boolean(reduce));
        onComplete?.();
      }
      if (next === "idle") completedRef.current = false;
    },
    [onComplete, onPhaseChange, reduce],
  );

  const applyIdleTransforms = useCallback(() => {
    if (mediaRef.current) {
      gsap.set(mediaRef.current, {
        scale: cfg.camera.fromScale,
        yPercent: 0,
        force3D: true,
      });
    }
    if (chromeRef.current) gsap.set(chromeRef.current, { opacity: 1, y: 0 });
    if (sceneRef.current) gsap.set(sceneRef.current, { opacity: 1 });
  }, []);

  const reset = useCallback(() => {
    applyIdleTransforms();
    setSceneVisible(true);
    setMugguActive(false);
    handoffStartedRef.current = false;
  }, [applyIdleTransforms]);

  const replay = useCallback(() => {
    setBusy(false);
    reset();
    setPhaseSafe("idle");
  }, [reset, setPhaseSafe]);

  useEffect(() => {
    onReplayReady?.(() => {
      emit("replay");
      replay();
    });
  }, [emit, onReplayReady, replay]);

  useEffect(() => {
    applyIdleTransforms();
  }, [applyIdleTransforms]);

  const goToScreen2 = useCallback(() => {
    if (handoffStartedRef.current) return;
    handoffStartedRef.current = true;
    setBusy(false);
    setMugguActive(false);
    setPhaseSafe("entered");
  }, [setPhaseSafe]);

  const onMugguComplete = useCallback(() => {
    setPhaseSafe("entering");
    emit("door-opening");
    goToScreen2();
  }, [emit, goToScreen2, setPhaseSafe]);

  const open = useCallback(() => {
    if (busy || phaseRef.current !== "idle") return;
    setBusy(true);
    unlock();
    emit("invitation-activation");
    setPhaseSafe("opening");
    handoffStartedRef.current = false;

    const chrome = chromeRef.current;
    const scene = sceneRef.current;
    const vanishMs = reduce ? 0.28 : cfg.timing.sceneVanish;

    const tl = gsap.timeline({
      onComplete: () => {
        setSceneVisible(false);
        setMugguActive(true);
      },
    });

    if (chrome) {
      tl.to(
        chrome,
        {
          opacity: 0,
          y: 10,
          duration: reduce ? 0.18 : cfg.timing.uiFade,
          ease: "power2.out",
        },
        0,
      );
    }

    if (scene) {
      tl.to(
        scene,
        {
          opacity: 0,
          scale: 1.03,
          duration: vanishMs,
          ease: "power2.inOut",
          force3D: true,
        },
        reduce ? 0 : 0.08,
      );
    } else {
      tl.add(() => {
        setSceneVisible(false);
        setMugguActive(true);
      });
    }

    if (reduce) {
      window.setTimeout(() => {
        if (!handoffStartedRef.current) onMugguComplete();
      }, 700);
    }
  }, [busy, emit, onMugguComplete, reduce, setPhaseSafe, unlock]);

  const { groom, bride } = weddingConfig.couple;
  const names = `${groom.firstName.en} & ${bride.firstName.en}`;
  const showChrome = phase === "idle";

  return (
    <CinematicSection
      id="grand-entrance"
      theme="finale"
      minHeight="screen"
      ariaLabel={`Grand invitation entrance for ${names}`}
      allowOverflow
      className={[
        "entrance-shell",
        "illustrated-intro-shell",
        "illustrated-intro-shell--grand",
        sceneLocked ? "entrance-shell--scene-locked" : "",
        phase !== "idle" ? "illustrated-intro-shell--opening" : "",
        mugguActive ? "illustrated-intro-shell--muggu" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="entrance-stage-frame illustrated-intro-frame">
        {sceneVisible ? (
          <div ref={sceneRef} className="illustrated-intro-scene">
            <div className="illustrated-intro-stage" aria-hidden>
              <div
                ref={mediaRef}
                className="illustrated-intro-media"
                style={{ transformOrigin: cfg.camera.origin }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cfg.plate}
                  alt=""
                  className="illustrated-intro-plate illustrated-intro-plate--grand"
                  decoding="async"
                  fetchPriority="high"
                  draggable={false}
                />
                <IntroLivingLayers active={phase === "idle"} />
              </div>
            </div>

            <div className="illustrated-intro-readability" aria-hidden />

            <div ref={chromeRef} className="illustrated-intro-chrome">
              <AnimatePresence>
                {showChrome ? (
                  <motion.div
                    className="illustrated-intro-copy illustrated-intro-copy--grand"
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.75, ease: "easeOut" }}
                  >
                    <WeddingMonogram
                      size={52}
                      tone="ivory"
                      className="illustrated-intro-monogram"
                    />
                    <TeluguText
                      as="p"
                      variant="body"
                      className="illustrated-intro-invocation"
                    >
                      {cfg.invocationTe}
                    </TeluguText>
                    <h2 className="illustrated-intro-title">{cfg.titleEn}</h2>
                    <p className="illustrated-intro-blessing">
                      {cfg.supportingEn}
                    </p>
                    <GoldDivider
                      variant="lotus"
                      tone="gold"
                      className="illustrated-intro-divider"
                    />
                    <p className="illustrated-intro-date">
                      {cfg.dateEn.toUpperCase()}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <div className="illustrated-intro-controls pointer-events-none">
                <SafeAreaContainer className="pointer-events-auto flex flex-col items-center gap-2 pb-5">
                  {showChrome ? (
                    <>
                      <ElegantButton
                        variant="ivory"
                        className="illustrated-intro-btn entrance-invite-btn--ceremonial min-w-[13.5rem] px-8"
                        onClick={open}
                        disabled={busy}
                        aria-label="Open the wedding invitation"
                      >
                        <span className="entrance-invite-ornament" aria-hidden>
                          ❋
                        </span>
                        {cfg.buttonLabel}
                        <span className="entrance-invite-ornament" aria-hidden>
                          ❋
                        </span>
                      </ElegantButton>
                      <p className="illustrated-intro-hint">{cfg.hint}</p>
                    </>
                  ) : null}
                </SafeAreaContainer>
              </div>
            </div>
          </div>
        ) : null}

        <IntroMugguCeremony
          active={mugguActive}
          duration={cfg.timing.mugguDraw}
          onComplete={onMugguComplete}
        />

        {playable && sceneVisible ? (
          <AudioControl muted={muted} onToggle={toggleMute} />
        ) : null}
      </div>

      <div
        id="entrance-integration-boundary"
        className="sr-only"
        aria-hidden
        suppressHydrationWarning
        data-phase={introToEntrancePhase(phase)}
        data-intro-phase={phase}
        data-complete={phase === "entered" ? "true" : "false"}
        data-reduced-motion={reduce === true ? "true" : "false"}
        data-scene-locked={sceneLocked ? "true" : "false"}
        data-entrance-mode="illustrated-grand"
        data-muggu={mugguActive ? "active" : "idle"}
        data-scene={sceneVisible ? "visible" : "vanished"}
      />
    </CinematicSection>
  );
}
