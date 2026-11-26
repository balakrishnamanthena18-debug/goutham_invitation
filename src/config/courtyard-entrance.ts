/**
 * Grand Temple Courtyard entrance — production opening (replaces wooden-door hero).
 * Door assets remain on disk for rollback; they are not active in this path.
 */

export const courtyardAssets = {
  plate: "/wedding/courtyard/grand-temple-courtyard.jpg",
  toran: "/wedding/courtyard/overlays/toran.webp",
  toranFallback: "/wedding/courtyard/overlays/toran-fallback.webp",
  bell: "/wedding/courtyard/overlays/bell.webp",
  bellFallback: "/wedding/courtyard/overlays/bell-fallback.webp",
  banana: "/wedding/courtyard/overlays/banana.webp",
  bananaFallback: "/wedding/courtyard/overlays/banana-fallback.webp",
  flame: "/assets/effects/flames/golden-spirit-flame.webp",
} as const;

export type CourtyardPhase =
  | "idle"
  | "preparing"
  | "journeying"
  | "approaching"
  | "transitioning"
  | "entered";

/** Map courtyard phases onto legacy entrance events used by InvitationExperience. */
export function courtyardToEntrancePhase(
  phase: CourtyardPhase,
): "closed" | "preparing" | "opening" | "revealed" | "entering" | "entered" {
  switch (phase) {
    case "idle":
      return "closed";
    case "preparing":
      return "preparing";
    case "journeying":
      return "opening";
    case "approaching":
      return "revealed";
    case "transitioning":
      return "entering";
    case "entered":
      return "entered";
  }
}

export const courtyardAnimation = {
  invocation: "శ్రీ గణేశాయ నమః",
  buttonLabel: "Open Invitation",
  hint: "Tap to begin",
  /** Mandap focal point in normalized scene coords */
  mandapOrigin: "50% 42%",
  timing: {
    uiFade: 0.45,
    approach: 2.4,
    mandapHold: 0.85,
    settle: 0.55,
  },
  camera: {
    far: { scale: 1.38, yPercent: -4.5 },
    mid: { scale: 1.52, yPercent: -5.5 },
    near: { scale: 1.72, yPercent: -7.2 },
  },
  reducedMotionDuration: 0.7,
  handoffDurationMs: 980,
  handoffReducedMs: 360,
} as const;

export function courtyardSequenceDuration(): number {
  const t = courtyardAnimation.timing;
  return t.uiFade + t.approach + t.mandapHold + t.settle;
}
