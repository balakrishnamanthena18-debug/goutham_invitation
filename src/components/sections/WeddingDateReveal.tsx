"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useId, useRef, type MutableRefObject } from "react";
import { motion } from "motion/react";
import { ScratchCard } from "@/components/interactive/ScratchCard";
import { CinematicSection } from "@/components/sections/CinematicSection";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { SafeAreaContainer } from "@/components/shared/SafeAreaContainer";
import { SceneBackground } from "@/components/shared/SceneBackground";
import { TeluguText } from "@/components/shared/TeluguText";
import { getAsset } from "@/config/assets";
import { dateRevealConfig } from "@/config/date-reveal";
import { layerStyle } from "@/config/layers";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { useScratchReveal } from "@/hooks/useScratchReveal";

function PetalBurst({ active }: { active: boolean }) {
  const reduce = useSafeReducedMotion();
  if (!active || reduce) return null;

  const petals = [1, 5, 9, 13, 17].map((n) => {
    const id = `effects.petal${String(n).padStart(2, "0")}`;
    return getAsset(id);
  });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {petals.map((asset, i) =>
        asset?.optimizedPath ? (
          <motion.img
            key={asset.id}
            src={asset.optimizedPath}
            alt=""
            className="absolute left-1/2 top-[42%] h-8 w-8 -translate-x-1/2 object-contain opacity-80"
            initial={{ opacity: 0, y: 0, x: 0, rotate: 0, scale: 0.6 }}
            animate={{
              opacity: [0, 1, 0],
              y: [-10, -80 - i * 18],
              x: (i - 2) * 36,
              rotate: (i - 2) * 25,
              scale: 1,
            }}
            transition={{ duration: 1.6, ease: "easeOut", delay: i * 0.05 }}
          />
        ) : null,
      )}
    </div>
  );
}

export function WeddingDateReveal({
  showLabProgress = false,
  scratchApiRef,
  onRevealedChange,
}: {
  showLabProgress?: boolean;
  /** Optional external reset handle for the lab. */
  scratchApiRef?: MutableRefObject<ReturnType<typeof useScratchReveal> | null>;
  onRevealedChange?: (revealed: boolean) => void;
}) {
  const reduce = useSafeReducedMotion();
  const headingId = useId();
  const celebratedRef = useRef(false);
  const api = useScratchReveal({ reducedMotion: reduce });
  const shadow = getAsset(dateRevealConfig.assets.botanicalShadow);
  const { copy, sectionId } = dateRevealConfig;

  useEffect(() => {
    if (scratchApiRef) scratchApiRef.current = api;
  }, [api, scratchApiRef]);

  useEffect(() => {
    onRevealedChange?.(api.revealed);
  }, [api.revealed, onRevealedChange]);

  useEffect(() => {
    if (api.revealed && !celebratedRef.current) {
      celebratedRef.current = true;
    }
    if (!api.revealed) celebratedRef.current = false;
  }, [api.revealed]);

  return (
    <CinematicSection
      id={sectionId}
      theme="finale"
      minHeight="screen"
      ariaLabel="Save the date scratch reveal"
      className="date-reveal-shell"
    >
      <div className="date-reveal-ambiance" aria-hidden />
      <div className="date-reveal-stage-frame relative mx-auto min-h-dvh">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <SceneBackground
            assetId={dateRevealConfig.assets.background}
            preferredWidth={768}
            objectFit="cover"
            objectPosition="center top"
            overlay="none"
            priority={false}
          />
          <div className="date-reveal-readability absolute inset-0" style={layerStyle("readabilityOverlay")} />
          {shadow?.optimizedPath ? (
            <img
              src={shadow.optimizedPath}
              alt=""
              className="absolute inset-x-0 top-0 h-[38%] w-full object-cover opacity-[0.18] mix-blend-multiply"
              style={layerStyle("distantDecoration")}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          ) : null}
        </div>

        <SafeAreaContainer className="relative flex min-h-dvh flex-col px-5 pb-12 pt-8">
          <div className="relative z-[1] flex flex-1 flex-col items-center">
            <TeluguText
              as="p"
              variant="body"
              className="text-center text-[var(--color-rosewood)]"
            >
              {copy.teluguHeading}
            </TeluguText>

            <p className="type-eyebrow mt-3 tracking-[0.3em] text-[var(--color-dark-gold)]">
              {copy.eyebrow}
            </p>

            <h2
              id={headingId}
              className="mt-2 text-center text-[clamp(2rem,7vw,2.85rem)] text-[var(--color-royal-kumkum)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {copy.headline}
            </h2>

            <p className="type-editorial mt-2 text-center text-[var(--color-rosewood)]">
              {copy.supporting}
            </p>
            <p className="type-caption mt-2 text-center text-[var(--color-muted-brown)]">
              {copy.blessing}
            </p>

            <GoldDivider variant="lotus" tone="gold" className="mx-auto mt-5 opacity-90" />

            <div className="relative mt-6 w-full">
              <ScratchCard api={api} showProgress={showLabProgress} />
              <PetalBurst active={api.revealed} />
            </div>
          </div>
        </SafeAreaContainer>
      </div>
    </CinematicSection>
  );
}
