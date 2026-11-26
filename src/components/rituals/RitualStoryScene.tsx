"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { FadeIn } from "@/components/animation/FadeIn";
import { RitualArtwork } from "@/components/rituals/RitualArtwork";
import { RitualContent } from "@/components/rituals/RitualContent";
import { SacredSteps } from "@/components/rituals/SacredSteps";
import { TalambraluParticles } from "@/components/rituals/TalambraluParticles";
import { SceneBackground } from "@/components/shared/SceneBackground";
import { getAsset } from "@/config/assets";
import type { RitualDefinition } from "@/config/wedding-rituals";
import { weddingRitualsConfig } from "@/config/wedding-rituals";
import { layerStyle } from "@/config/layers";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { emitRitualEntered } from "@/lib/ritual-events";

export function RitualStoryScene({
  ritual,
  index,
  total,
}: {
  ritual: RitualDefinition;
  index: number;
  total: number;
}) {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const enteredRef = useRef(false);
  const shadow = getAsset(weddingRitualsConfig.sharedAssets.botanicalShadow);
  const hasBg = Boolean(ritual.backgroundAssetId);
  const isTalambralu = ritual.id === "talambralu";
  const isSaptapadi = ritual.id === "saptapadi";
  const reverse = index % 2 === 1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          if (!enteredRef.current) {
            enteredRef.current = true;
            emitRitualEntered(ritual.id);
          }
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ritual.id]);

  return (
    <article
      ref={ref}
      id={`ritual-${ritual.id}`}
      className={`ritual-story ${reverse ? "is-reverse" : ""}`}
      aria-labelledby={`ritual-title-${ritual.id}`}
    >
      {hasBg ? (
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <SceneBackground
            assetId={ritual.backgroundAssetId!}
            preferredWidth={768}
            objectFit="cover"
            objectPosition="center center"
            overlay="none"
          />
          <div className="ritual-story-wash absolute inset-0" />
        </div>
      ) : null}

      <div className="relative z-[1] flex flex-col gap-6 py-8">
        <div className={reverse ? "order-2" : "order-1"}>
          <RitualContent ritual={ritual} index={index} total={total} />
          {/* Hidden anchor for heading association */}
          <span id={`ritual-title-${ritual.id}`} className="sr-only">
            {ritual.englishTitle}
          </span>
        </div>

        <div className={`relative ${reverse ? "order-1" : "order-2"}`}>
          <FadeIn delay={0.1}>
            <div className="relative mx-auto">
              <RitualArtwork ritual={ritual} />
              {isTalambralu ? (
                <TalambraluParticles key={replayKey} active={inView} />
              ) : null}
            </div>
          </FadeIn>

          {isTalambralu && !reduce ? (
            <div className="mt-4 text-center">
              <button
                type="button"
                className="ritual-replay-btn"
                onClick={() => setReplayKey((k) => k + 1)}
              >
                {weddingRitualsConfig.copy.replayBlessings}
              </button>
            </div>
          ) : null}
        </div>

        {isSaptapadi ? (
          <div className="order-3">
            <SacredSteps active={inView} />
          </div>
        ) : null}
      </div>

      {shadow?.optimizedPath && !hasBg ? (
        <img
          src={shadow.optimizedPath}
          alt=""
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] w-full object-cover opacity-[0.12] mix-blend-multiply"
          style={layerStyle("distantDecoration")}
          loading="lazy"
          decoding="async"
          draggable={false}
          aria-hidden
        />
      ) : null}
    </article>
  );
}
