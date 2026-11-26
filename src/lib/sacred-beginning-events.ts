import { sacredBeginningConfig } from "@/config/sacred-beginning";

/** Optional lifecycle event for future soundtrack sync (Phase 13). */
export function emitSacredBeginningReady(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(sacredBeginningConfig.events.ready, {
      detail: { sectionId: sacredBeginningConfig.sectionId },
    }),
  );
}
