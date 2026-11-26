"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { royalV2Assets } from "@/config/royal-v2";

/**
 * Warm dissolve from grand temple arrival (Screen 1) → Sacred Ganesha (Screen 2).
 */
export function CinematicHandoff({
  active,
  reducedMotion,
  durationMs,
  onCovered,
  onFinished,
}: {
  active: boolean;
  reducedMotion: boolean | null;
  durationMs?: number;
  onCovered?: () => void;
  onFinished?: () => void;
}) {
  const coveredRef = useRef(false);
  const finishedRef = useRef(false);
  const reduce = Boolean(reducedMotion);
  const cycleMs = durationMs ?? (reduce ? 280 : 720);
  const sacredSrc = royalV2Assets.sacred;

  useEffect(() => {
    if (!active) {
      coveredRef.current = false;
      finishedRef.current = false;
      return;
    }

    coveredRef.current = false;
    finishedRef.current = false;

    const coverAt = Math.max(60, Math.round(cycleMs * 0.32));
    const coverTimer = window.setTimeout(() => {
      if (coveredRef.current) return;
      coveredRef.current = true;
      onCovered?.();
    }, coverAt);

    const finishTimer = window.setTimeout(() => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      onFinished?.();
    }, cycleMs + 30);

    return () => {
      window.clearTimeout(coverTimer);
      window.clearTimeout(finishTimer);
    };
  }, [active, cycleMs, onCovered, onFinished]);

  if (!active) return null;

  return (
    <div
      className="cinematic-handoff cinematic-handoff--illustrated cinematic-handoff--to-ganesha"
      style={{
        zIndex: 80,
        animation: `cinematic-handoff-cycle ${cycleMs}ms cubic-bezier(0.22, 1, 0.36, 1) forwards`,
      }}
      aria-hidden
    >
      <div className="cinematic-handoff-stage">
        {sacredSrc ? (
          <img
            src={sacredSrc}
            alt=""
            className="cinematic-handoff-sacred"
            decoding="async"
            draggable={false}
          />
        ) : null}
        <div className="cinematic-handoff-warmth" />
      </div>
    </div>
  );
}
