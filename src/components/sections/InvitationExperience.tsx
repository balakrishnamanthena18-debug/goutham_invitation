"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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

/**
 * Root invitation: entrance → blessings → date → countdown → family → sacred → traditions → venue boundary.
 */
export function InvitationExperience() {
  const reduce = useSafeReducedMotion();
  const [blessingsActive, setBlessingsActive] = useState(false);
  const [revealKey, setRevealKey] = useState(0);
  const [dateRevealed, setDateRevealed] = useState(false);
  const preloadedRef = useRef(false);
  const datePreloadedRef = useRef(false);
  const familyPreloadedRef = useRef(false);
  const sacredPreloadedRef = useRef(false);
  const ritualsPreloadedRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);

  const onPhaseChange = useCallback((phase: EntrancePhase) => {
    if (phase === "preparing" || phase === "opening") {
      if (!preloadedRef.current) {
        preloadedRef.current = true;
        preloadBlessingsArt();
      }
    }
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
    }
    if (phase === "closed") {
      setBlessingsActive(false);
      setRevealKey((k) => k + 1);
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = null;
      }
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, []);

  const onComplete = useCallback(() => {
    setBlessingsActive(true);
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
    const delay = reduce ? 80 : 280;
    scrollTimerRef.current = window.setTimeout(() => {
      document
        .getElementById(blessingsConfig.sectionId)
        ?.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        });
    }, delay);
  }, [reduce]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  return (
    <>
      <GrandEntrance
        showTemporaryWelcome={false}
        onComplete={onComplete}
        onPhaseChange={onPhaseChange}
      />

      <DivineBlessings active={blessingsActive} revealKey={revealKey} />

      <WeddingDateReveal onRevealedChange={setDateRevealed} />

      {/* Countdown may dim until scratch; later sections remain scroll-reachable */}
      <WeddingCountdown visible={dateRevealed} />

      <FamilyIntroduction />

      <SacredBeginning />

      <WeddingTraditions />

      <WeddingVenue />
    </>
  );
}
