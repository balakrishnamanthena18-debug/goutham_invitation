"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CinematicHandoff } from "@/components/entrance/CinematicHandoff";
import { DivineBlessings } from "@/components/sections/DivineBlessings";
import { FamilyIntroduction } from "@/components/sections/FamilyIntroduction";
import { GrandEntrance } from "@/components/sections/GrandEntrance";
import { SacredBeginning } from "@/components/sections/SacredBeginning";
import { WeddingCountdown } from "@/components/sections/WeddingCountdown";
import { WeddingDateReveal } from "@/components/sections/WeddingDateReveal";
import { WeddingTraditions } from "@/components/sections/WeddingTraditions";
import { WeddingVenue } from "@/components/sections/WeddingVenue";
import { getAsset } from "@/config/assets";
import { blessingsConfig } from "@/config/blessings";
import { dateRevealConfig } from "@/config/date-reveal";
import { entranceAnimation } from "@/config/entrance-animation";
import { familyConfig } from "@/config/family";
import { sacredBeginningConfig } from "@/config/sacred-beginning";
import { weddingRitualsConfig } from "@/config/wedding-rituals";
import type { EntrancePhase } from "@/config/entrance-animation";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

function preloadSrc(src: string | null | undefined) {
  if (!src || typeof window === "undefined") return;
  const img = new Image();
  img.decoding = "async";
  img.src = src;
}

function preloadBlessingsArt() {
  const bg = getAsset(blessingsConfig.assets.background);
  const ganesha = getAsset(blessingsConfig.assets.ganesha);
  const shadow = getAsset(blessingsConfig.assets.botanicalShadow);
  preloadSrc(bg?.variants?.["768"] ?? bg?.optimizedPath);
  preloadSrc(ganesha?.variants?.["768"] ?? ganesha?.optimizedPath);
  preloadSrc(shadow?.optimizedPath);
}

function preloadDateRevealArt() {
  const bg = getAsset(dateRevealConfig.assets.background);
  const frame = getAsset(dateRevealConfig.assets.frame);
  preloadSrc(bg?.variants?.["768"] ?? bg?.optimizedPath);
  preloadSrc(frame?.variants?.["768"] ?? frame?.optimizedPath);
}

function preloadFamilyArt() {
  const bg = getAsset(familyConfig.assets.background);
  const groomFrame = getAsset(familyConfig.assets.groomFrame);
  const brideFrame = getAsset(familyConfig.assets.brideFrame);
  preloadSrc(bg?.variants?.["768"] ?? bg?.optimizedPath);
  preloadSrc(groomFrame?.variants?.["768"] ?? groomFrame?.optimizedPath);
  preloadSrc(brideFrame?.variants?.["768"] ?? brideFrame?.optimizedPath);
}

function preloadSacredArt() {
  const bg = getAsset(sacredBeginningConfig.assets.background);
  const shadow = getAsset(sacredBeginningConfig.assets.botanicalShadow);
  preloadSrc(bg?.variants?.["768"] ?? bg?.optimizedPath);
  preloadSrc(shadow?.optimizedPath);
}

function preloadRitualsArt() {
  const jeela = getAsset("rituals.jeelakarraBellam");
  const bowl = getAsset("rituals.talambraluBowl");
  const mandap = getAsset(weddingRitualsConfig.sharedAssets.mandap);
  preloadSrc(jeela?.variants?.["768"] ?? jeela?.optimizedPath);
  preloadSrc(bowl?.variants?.["768"] ?? bowl?.optimizedPath);
  preloadSrc(mandap?.variants?.["768"] ?? mandap?.optimizedPath);
}

function jumpToBlessingsInstant() {
  const el = document.getElementById(blessingsConfig.sectionId);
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
 * Root invitation: fixed cinematic entrance → door open → handoff → blessings.
 * Downstream sections stay unmounted until the entrance sequence finishes.
 */
export function InvitationExperience() {
  const reduce = useSafeReducedMotion();
  /** Fixed full-viewport entrance until handoff finishes. */
  const [sceneLocked, setSceneLocked] = useState(true);
  /** Mount blessings + rest of invitation only after covered handoff. */
  const [downstreamReady, setDownstreamReady] = useState(false);
  const [blessingsActive, setBlessingsActive] = useState(false);
  const [handoffActive, setHandoffActive] = useState(false);
  const [revealKey, setRevealKey] = useState(0);
  const [dateRevealed, setDateRevealed] = useState(false);
  const preloadedRef = useRef(false);
  const datePreloadedRef = useRef(false);
  const familyPreloadedRef = useRef(false);
  const sacredPreloadedRef = useRef(false);
  const ritualsPreloadedRef = useRef(false);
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
        preloadBlessingsArt();
      }
    }

    // Handoff only after doors + camera complete — never during door swing
    if (phase === "entered") {
      if (!datePreloadedRef.current) {
        datePreloadedRef.current = true;
        preloadDateRevealArt();
      }
      if (!familyPreloadedRef.current) {
        familyPreloadedRef.current = true;
        preloadFamilyArt();
      }
      if (!sacredPreloadedRef.current) {
        sacredPreloadedRef.current = true;
        preloadSacredArt();
      }
      if (!ritualsPreloadedRef.current) {
        ritualsPreloadedRef.current = true;
        preloadRitualsArt();
      }
      if (!handoffStartedRef.current) {
        handoffStartedRef.current = true;
        setHandoffActive(true);
      }
    }

    if (phase === "closed") {
      handoffStartedRef.current = false;
      setHandoffActive(false);
      setBlessingsActive(false);
      setDownstreamReady(false);
      setSceneLocked(true);
      setRevealKey((k) => k + 1);
      lockDocumentScroll();
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);

  const onComplete = useCallback(() => {
    if (!datePreloadedRef.current) {
      datePreloadedRef.current = true;
      preloadDateRevealArt();
    }
    if (!familyPreloadedRef.current) {
      familyPreloadedRef.current = true;
      preloadFamilyArt();
    }
    if (!sacredPreloadedRef.current) {
      sacredPreloadedRef.current = true;
      preloadSacredArt();
    }
    if (!ritualsPreloadedRef.current) {
      ritualsPreloadedRef.current = true;
      preloadRitualsArt();
    }
    // Safety: if phase callback missed entered, still start handoff once
    if (!handoffStartedRef.current) {
      handoffStartedRef.current = true;
      setHandoffActive(true);
    }
  }, []);

  const onHandoffCovered = useCallback(() => {
    // Mount downstream while overlay covers; spacer keeps blessings at ~100dvh
    setDownstreamReady(true);
    window.requestAnimationFrame(() => {
      jumpToBlessingsInstant();
      setBlessingsActive(true);
      // Second frame: layout settled after mount
      window.requestAnimationFrame(() => jumpToBlessingsInstant());
    });
  }, []);

  const onHandoffFinished = useCallback(() => {
    setHandoffActive(false);
    // Release fixed entrance → relative; spacer removed via data attribute
    setSceneLocked(false);
    unlockDocumentScroll();
    // Re-assert blessings in view after layout reflow
    window.requestAnimationFrame(() => jumpToBlessingsInstant());
  }, []);

  const onReplayReady = useCallback((fn: () => void) => {
    replayRef.current = fn;
  }, []);

  const handleReplayEntrance = useCallback(() => {
    lockDocumentScroll();
    setSceneLocked(true);
    setDownstreamReady(false);
    setBlessingsActive(false);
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
    >
      {/* Holds document flow while entrance is position:fixed so blessings lands below */}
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
          <DivineBlessings
            active={blessingsActive}
            revealKey={revealKey}
            onReplayEntrance={handleReplayEntrance}
          />

          <WeddingDateReveal onRevealedChange={setDateRevealed} />

          <WeddingCountdown visible={dateRevealed} />

          <FamilyIntroduction />

          <SacredBeginning />

          <WeddingTraditions />

          <WeddingVenue />
        </div>
      ) : null}
    </div>
  );
}
