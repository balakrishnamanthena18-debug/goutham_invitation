"use client";

import { ElegantButton } from "@/components/shared/ElegantButton";
import { SafeAreaContainer } from "@/components/shared/SafeAreaContainer";
import type { EntrancePhase } from "@/config/entrance-animation";
import { layerStyle } from "@/config/layers";

export function EntranceControls({
  phase,
  onOpen,
  onSkip,
  busy = false,
}: {
  phase: EntrancePhase;
  onOpen: () => void;
  /** Replay lives discreetly after the cinematic handoff — not here. */
  onSkip?: () => void;
  busy?: boolean;
}) {
  const showOpen = phase === "closed";
  const showSkip =
    Boolean(onSkip) &&
    (phase === "preparing" ||
      phase === "opening" ||
      phase === "revealed" ||
      phase === "entering");

  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0"
      style={layerStyle("interactiveControls")}
    >
      <SafeAreaContainer className="pointer-events-auto flex flex-col items-center gap-3 pb-4 pt-8">
        {showOpen ? (
          <ElegantButton
            variant="ivory"
            className="entrance-invite-btn entrance-invite-btn--ceremonial min-w-[14rem] px-8 shadow-[0_10px_28px_rgb(36_20_31_/0.28)]"
            onClick={onOpen}
            disabled={busy}
            aria-label="Open the wedding invitation"
          >
            <span className="entrance-invite-ornament" aria-hidden>
              ❋
            </span>
            Open the invitation
            <span className="entrance-invite-ornament" aria-hidden>
              ❋
            </span>
          </ElegantButton>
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
}
