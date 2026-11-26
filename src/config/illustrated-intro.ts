/**
 * Illustrated V2C grand intro — Screen 1 (arrival) before Sacred Ganesha (Screen 2).
 */

import { weddingConfig } from "@/config/wedding";

export const illustratedIntroConfig = {
  plate: "/wedding/illustrated-v2/intro/01-grand-temple-arrival.jpg",
  invocationTe:
    weddingConfig.auspiciousInvocation?.te
      ?.map((line) => line.replace(/!+$/, ""))
      .join(" · ") || "శ్రీరస్తు · శుభమస్తు · కళ్యాణమస్తు",
  titleEn: "A Sacred Invitation",
  supportingEn: "Together with our families",
  dateEn: weddingConfig.weddingDate.displayEn,
  buttonLabel: "Open Invitation",
  hint: "Tap to begin",
  timing: {
    uiFade: 0.3,
    /** Screen 1 fully vanishes before muggu */
    sceneVanish: 0.55,
    /** Full-screen muggu ceremony alone */
    mugguDraw: 2.4,
    /** Unused (kept for type stability) */
    cameraPush: 0.8,
    settle: 0.1,
    /** Soft handoff muggu → Sacred */
    crossfade: 0.75,
  },
  camera: {
    fromScale: 1.0,
    toScale: 1.0,
    yPercent: 0,
    origin: "50% 40%",
  },
  reducedMotionDuration: 0.55,
  /** Crossfade Screen 1 → 2 (ms helpers) */
  handoffDurationMs: 950,
  handoffReducedMs: 420,
} as const;

export type IllustratedIntroPhase =
  | "idle"
  | "opening"
  | "entering"
  | "entered";

export function introToEntrancePhase(
  phase: IllustratedIntroPhase,
): "closed" | "preparing" | "opening" | "revealed" | "entering" | "entered" {
  switch (phase) {
    case "idle":
      return "closed";
    case "opening":
      return "preparing";
    case "entering":
      return "entering";
    case "entered":
      return "entered";
  }
}
