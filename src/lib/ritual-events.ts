import { weddingRitualsConfig } from "@/config/wedding-rituals";

export function emitRitualEntered(ritualId: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(weddingRitualsConfig.events.ritualEntered, {
      detail: { ritualId },
    }),
  );
}

export function emitTalambraluRevealed(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(weddingRitualsConfig.events.talambraluRevealed),
  );
}

export function emitSaptapadiRevealed(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(weddingRitualsConfig.events.saptapadiRevealed),
  );
}
