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
      className="ritual-sacred-steps ritual-sacred-steps-vertical mx-auto mt-5 w-full"
      aria-label="Seven sacred steps of Saptapadi"
    >
      {steps.map((step, i) => (
        <li key={step.id}>
          <FadeIn delay={reduce ? 0 : 0.05 * i}>
            <span className="ritual-step-lotus" aria-hidden>
              <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
                <path
                  d="M14 4.5c1.8 2.2 3.2 3.6 3.2 5.6a3.2 3.2 0 1 1-6.4 0c0-2 1.4-3.4 3.2-5.6Z"
                  fill="color-mix(in srgb, var(--ornament-gold) 35%, transparent)"
                  stroke="var(--ornament-gold)"
                  strokeWidth="1.1"
                />
                <path
                  d="M14 23c-3.2-3.2-5.6-5.8-5.6-8.4a5.6 5.6 0 0 1 11.2 0c0 2.6-2.4 5.2-5.6 8.4Z"
                  stroke="var(--ornament-gold)"
                  strokeWidth="1.15"
                />
              </svg>
            </span>
          </FadeIn>
          <div>
            <span className="ritual-step-num">Step {i + 1}</span>
            <span className="ritual-step-label mt-0.5 block">{step.label}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
