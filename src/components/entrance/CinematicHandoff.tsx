"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { royalV2Assets } from "@/config/royal-v2";

/**
 * Fixed-viewport scene dissolve from photoreal temple entrance → Illustrated V2C Sacred Ganesha.
 * Warm ivory/gold wash bridges the style shift so the handoff feels intentional.
 *
 * Uses GSAP-free CSS via the `animation` shorthand (inline) so global
 * reduced-motion resets cannot strip `animation-name` from class rules.
 * Timers drive lifecycle callbacks reliably even if animationend is missed.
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
  /** Full dissolve cycle duration (in → hold → out). */
  durationMs?: number;
  /** Fired when overlay fully covers the viewport (safe to jump scroll). */
  onCovered?: () => void;
  /** Fired when overlay has dissolved away. */
  onFinished?: () => void;
}) {
  const coveredRef = useRef(false);
  const finishedRef = useRef(false);
  const reduce = Boolean(reducedMotion);
  const cycleMs = durationMs ?? (reduce ? 520 : 1100);
  const sacredSrc = royalV2Assets.sacred;

  useEffect(() => {
    if (!active) {
      coveredRef.current = false;
      finishedRef.current = false;
      return;
    }

    coveredRef.current = false;
    finishedRef.current = false;

    /* Match cinematic-handoff-cycle peak opacity (~28%) */
    const coverAt = Math.max(80, Math.round(cycleMs * 0.3));
    const coverTimer = window.setTimeout(() => {
      if (coveredRef.current) return;
      coveredRef.current = true;
      onCovered?.();
    }, coverAt);

    const finishTimer = window.setTimeout(() => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      onFinished?.();
    }, cycleMs + 40);

    return () => {
      window.clearTimeout(coverTimer);
      window.clearTimeout(finishTimer);
    };
  }, [active, cycleMs, onCovered, onFinished]);

  if (!active) return null;

  return (
    <div
      className="cinematic-handoff cinematic-handoff--illustrated"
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
