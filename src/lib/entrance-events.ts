import type { EntrancePhase } from "@/config/entrance-animation";

/** DOM event name for Phase 05+ listeners (document-level). */
export const ENTRANCE_COMPLETE_EVENT = "wedding:entrance-complete";
export const ENTRANCE_PHASE_EVENT = "wedding:entrance-phase";

export type EntranceCompleteDetail = {
  phase: "entered";
  reducedMotion: boolean;
};

export type EntrancePhaseDetail = {
  phase: EntrancePhase;
};

export function dispatchEntranceComplete(reducedMotion: boolean) {
  if (typeof document === "undefined") return;
  document.dispatchEvent(
    new CustomEvent<EntranceCompleteDetail>(ENTRANCE_COMPLETE_EVENT, {
      detail: { phase: "entered", reducedMotion },
    }),
  );
}

export function dispatchEntrancePhase(phase: EntrancePhase) {
  if (typeof document === "undefined") return;
  document.dispatchEvent(
    new CustomEvent<EntrancePhaseDetail>(ENTRANCE_PHASE_EVENT, {
      detail: { phase },
    }),
  );
}
