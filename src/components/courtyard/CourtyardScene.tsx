"use client";

import { useEffect, useRef } from "react";
import { CourtyardLivingLayers } from "@/components/courtyard/CourtyardLivingLayers";
import {
  courtyardAnimation,
  courtyardAssets,
  type CourtyardPhase,
} from "@/config/courtyard-entrance";
import type { CourtyardSceneRefs } from "@/hooks/useCourtyardSequence";

export function CourtyardScene({
  bindRefs,
  phase,
  reducedMotion = false,
}: {
  bindRefs: (partial: Partial<CourtyardSceneRefs>) => void;
  phase: CourtyardPhase;
  reducedMotion?: boolean | null;
}) {
  const farRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const nearRef = useRef<HTMLDivElement>(null);
  const living = phase === "idle" || phase === "preparing";

  useEffect(() => {
    bindRefs({
      far: farRef.current,
      mid: midRef.current,
      near: nearRef.current,
    });
  }, [bindRefs]);

  return (
    <div
      className="courtyard-stage"
      style={{ ["--courtyard-origin" as string]: courtyardAnimation.mandapOrigin }}
      aria-hidden
    >
      {/* L0–L3 far architecture — slower dolly */}
      <div ref={farRef} className="courtyard-layer courtyard-layer--far">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={courtyardAssets.plate}
          alt=""
          className="courtyard-plate"
          decoding="async"
          fetchPriority="high"
          draggable={false}
        />
        <div className="courtyard-atmosphere" />
      </div>

      {/* Mid living ceremonial motion — tracks medium depth */}
      <div ref={midRef} className="courtyard-layer courtyard-layer--mid">
        <CourtyardLivingLayers reducedMotion={reducedMotion} active={living} />
      </div>

      {/* Near parallax accent — moves most during journey */}
      <div ref={nearRef} className="courtyard-layer courtyard-layer--near">
        <div className="courtyard-near-veil" />
      </div>
    </div>
  );
}
