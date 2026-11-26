"use client";

import { useEffect } from "react";
import { FadeIn } from "@/components/animation/FadeIn";
import { weddingRitualsConfig } from "@/config/wedding-rituals";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { emitSaptapadiRevealed } from "@/lib/ritual-events";

export function SacredSteps({ active }: { active: boolean }) {
  const reduce = useSafeReducedMotion();
  const steps = weddingRitualsConfig.saptapadiSteps;

  useEffect(() => {
    if (active) emitSaptapadiRevealed();
  }, [active]);

  return (
    <ol
      className="ritual-sacred-steps mx-auto mt-6 grid w-full max-w-sm grid-cols-7 gap-1 px-1"
      aria-label="Seven sacred steps of Saptapadi"
    >
      {steps.map((step, i) => (
        <li key={step.id} className="flex flex-col items-center text-center">
          <FadeIn delay={reduce ? 0 : 0.08 * i}>
            <span className="ritual-step-lotus" aria-hidden>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path
                  d="M14 23c-3.2-3.2-5.6-5.8-5.6-8.4a5.6 5.6 0 0 1 11.2 0c0 2.6-2.4 5.2-5.6 8.4Z"
                  stroke="var(--ornament-gold)"
                  strokeWidth="1.2"
                />
                <circle
                  cx="14"
                  cy="13"
                  r="2.2"
                  fill="none"
                  stroke="var(--ornament-gold)"
                  strokeWidth="1"
                />
              </svg>
            </span>
            <span className="mt-1 block text-[0.55rem] leading-tight tracking-wide text-[var(--color-muted-brown)]">
              {i + 1}
            </span>
            <span className="mt-0.5 block text-[0.5rem] leading-tight text-[var(--color-rosewood)]">
              {step.label}
            </span>
          </FadeIn>
        </li>
      ))}
    </ol>
  );
}
