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
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ritual.id]);

  return (
    <article
      ref={ref}
      id={`ritual-${ritual.id}`}
      className="ritual-story"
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

      <div className="relative z-[1] flex flex-col gap-4 py-7">
        {/* Image first — cinematic ritual storytelling */}
        <div className="relative order-1">
          <FadeIn delay={0.05}>
            <div className="relative mx-auto">
              <RitualArtwork ritual={ritual} />
              {isTalambralu ? (
                <TalambraluParticles key={replayKey} active={inView} />
              ) : null}
            </div>
          </FadeIn>

          {isTalambralu && !reduce ? (
            <div className="mt-3 text-center">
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

        <div className="order-2">
          <RitualContent ritual={ritual} index={index} total={total} />
          <span id={`ritual-title-${ritual.id}`} className="sr-only">
            {ritual.englishTitle}
          </span>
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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] w-full object-cover opacity-[0.08] mix-blend-multiply"
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      ) : null}
    </article>
  );
}
