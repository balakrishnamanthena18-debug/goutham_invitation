/** Lifecycle events for Phase 06 date reveal (future audio sync). */

export const DATE_REVEALED_EVENT = "wedding:date-revealed";

export type DateRevealedDetail = {
  method: "scratch" | "button" | "restored";
  reducedMotion: boolean;
};

export function dispatchDateRevealed(detail: DateRevealedDetail) {
  if (typeof document === "undefined") return;
  document.dispatchEvent(
    new CustomEvent<DateRevealedDetail>(DATE_REVEALED_EVENT, { detail }),
  );
}
