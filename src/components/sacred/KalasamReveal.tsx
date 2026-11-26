"use client";

import { FadeIn } from "@/components/animation/FadeIn";

/**
 * Kalasam / ceremonial vessels are baked into `rituals.mandapLamps`.
 * This component provides a respectful visual pause (ornamental spacer)
 * rather than stacking a second vessel cutout.
 */
export function KalasamReveal() {
  return (
    <FadeIn delay={0.1} className="mx-auto w-full max-w-xs">
      <div
        className="sacred-centerpiece-spacer mx-auto"
        aria-hidden
      />
      <p className="sr-only">
        Traditional Telugu wedding mandap with ceremonial kalasam vessels,
        brass deepams, and floral garlands.
      </p>
    </FadeIn>
  );
}
