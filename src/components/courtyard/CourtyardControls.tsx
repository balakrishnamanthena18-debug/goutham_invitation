"use client";

import { forwardRef } from "react";
import { ElegantButton } from "@/components/shared/ElegantButton";
import { SafeAreaContainer } from "@/components/shared/SafeAreaContainer";
import { courtyardAnimation, type CourtyardPhase } from "@/config/courtyard-entrance";

export const CourtyardControls = forwardRef<
  HTMLDivElement,
  {
    phase: CourtyardPhase;
    onOpen: () => void;
    onSkip?: () => void;
    busy?: boolean;
  }
>(function CourtyardControls({ phase, onOpen, onSkip, busy = false }, ref) {
  const showOpen = phase === "idle";
  const showSkip =
    Boolean(onSkip) &&
    (phase === "preparing" ||
      phase === "journeying" ||
      phase === "approaching" ||
      phase === "transitioning");

  return (
    <div ref={ref} className="courtyard-controls pointer-events-none">
      <SafeAreaContainer className="pointer-events-auto flex flex-col items-center gap-2 pb-5 pt-6">
        {showOpen ? (
          <>
            <ElegantButton
              variant="ivory"
              className="courtyard-invite-btn entrance-invite-btn--ceremonial min-w-[13.5rem] px-8"
              onClick={onOpen}
              disabled={busy}
              aria-label="Open the wedding invitation"
            >
              <span className="entrance-invite-ornament" aria-hidden>
                ❋
              </span>
              {courtyardAnimation.buttonLabel}
              <span className="entrance-invite-ornament" aria-hidden>
                ❋
              </span>
            </ElegantButton>
            <p className="courtyard-invite-hint">{courtyardAnimation.hint}</p>
          </>
        ) : null}

        {showSkip ? (
          <button
            type="button"
            className="type-caption text-[var(--color-pale-gold)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            onClick={onSkip}
          >
            Skip animation
          </button>
        ) : null}
      </SafeAreaContainer>
    </div>
  );
});
