import entranceGeometry from "@/config/entrance-geometry.json";

/** Phase 04C cinematic door sequence tokens. */
export const entranceAnimation = {
  /** Stronger perspective makes inward swing readable on mobile. */
  perspectivePx: 1200,
  perspectiveOrigin: "50% 46%",
  /**
   * Inward open angles (degrees).
   * CSS: +Z toward viewer; rotateY z′ = −x·sin(θ).
   * Left free edge is +x from hinge → needs +θ so z′ < 0 (into temple).
   * Right free edge is −x from hinge → needs −θ so z′ < 0.
   */
  leftOpenDeg: 88,
  rightOpenDeg: -88,
  /** Per-leaf GSAP transformPerspective — more reliable than ancestor-only perspective. */
  doorTransformPerspective: 1400,
  hinge: {
    /**
     * Nudge origins slightly into the stone frame so the hinge edge
     * stays occluded during inward rotateY (kills micro light leaks).
     */
    left: {
      x: entranceGeometry.normalized.leftHinge.x - 0.01,
      y: entranceGeometry.normalized.leftHinge.y,
    },
    right: {
      x: entranceGeometry.normalized.rightHinge.x + 0.01,
      y: entranceGeometry.normalized.rightHinge.y,
    },
  },
  /** Normalized door aperture — used for hinge/threshold seal strips. */
  doorBox: entranceGeometry.normalized.doorBox,
  bottomThresholdY: entranceGeometry.normalized.bottomThresholdY,
  timing: {
    /**
     * Cinematic correction timeline (~0–3.9s to camera settle;
     * blessings dissolve continues in CinematicHandoff).
     */
    typographyFade: 0.4,
    anticipation: 0.3,
    doorOpen: 1.65,
    doorStagger: 0.08,
    holdRevealed: 0.45,
    cameraEnter: 0.85,
    settle: 0.25,
  },
  camera: {
    /**
     * Push toward corridor vanishing point (arch ≈50%/42%).
     * Kept modest to avoid bottom clipping / side bleed during dolly.
     */
    scale: 1.24,
    yPercent: -2,
    origin: "50% 42%",
  },
  /** Short but still visible door swing for reduced-motion (not an instant cut). */
  reducedMotionDoorDuration: 0.55,
  reducedMotionDuration: 0.45,
  /** Fixed-viewport blessings dissolve after doors/camera (not scrollIntoView). */
  handoffDurationMs: 900,
  handoffReducedMs: 360,
} as const;

export type EntrancePhase =
  | "closed"
  | "preparing"
  | "opening"
  | "revealed"
  | "entering"
  | "entered";

export function hingeOrigin(side: "left" | "right"): string {
  const h = entranceAnimation.hinge[side];
  return `${(h.x * 100).toFixed(2)}% ${(h.y * 100).toFixed(2)}%`;
}

export function totalSequenceDuration(): number {
  const t = entranceAnimation.timing;
  return (
    t.typographyFade +
    t.anticipation +
    t.doorOpen +
    t.doorStagger +
    t.holdRevealed +
    t.cameraEnter +
    t.settle
  );
}
