/** Lifecycle events for Phase 05 blessings (future audio / Phase 06). */

export const BLESSINGS_READY_EVENT = "wedding:blessings-ready";
export const BLESSINGS_COMPLETE_EVENT = "wedding:blessings-reveal-complete";

export type BlessingsReadyDetail = {
  reducedMotion: boolean;
};

export function dispatchBlessingsReady(reducedMotion: boolean) {
  if (typeof document === "undefined") return;
  document.dispatchEvent(
    new CustomEvent<BlessingsReadyDetail>(BLESSINGS_READY_EVENT, {
      detail: { reducedMotion },
    }),
  );
}

export function dispatchBlessingsRevealComplete() {
  if (typeof document === "undefined") return;
  document.dispatchEvent(new CustomEvent(BLESSINGS_COMPLETE_EVENT));
}
