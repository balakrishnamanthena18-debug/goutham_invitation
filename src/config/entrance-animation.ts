import entranceGeometry from "@/config/entrance-geometry.json";

/** Phase 04C cinematic door sequence tokens. */
export const entranceAnimation = {
  perspectivePx: 1600,
  perspectiveOrigin: "50% 46%",
  /**
   * Inward open angles (degrees).
   * CSS: +Z toward viewer; rotateY z′ = −x·sin(θ).
   * Left free edge is +x from hinge → needs +θ so z′ < 0 (into temple).
   * Right free edge is −x from hinge → needs −θ so z′ < 0.
   */
  leftOpenDeg: 84,
  rightOpenDeg: -84,
  hinge: {
    left: {
      x: entranceGeometry.normalized.leftHinge.x,
      y: entranceGeometry.normalized.leftHinge.y,
    },
    right: {
      x: entranceGeometry.normalized.rightHinge.x,
      y: entranceGeometry.normalized.rightHinge.y,
    },
  },
  timing: {
    /** Phase 04E polish — snappier feedback, still cinematic (~3.8s). */
    typographyFade: 0.35,
    anticipation: 0.22,
    doorOpen: 1.65,
    doorStagger: 0.05,
    holdRevealed: 0.25,
    cameraEnter: 0.8,
    settle: 0.35,
  },
  camera: {
    /** Mild forward push through doorway (not a full-frame enlarge). */
    scale: 1.2,
    yPercent: -3,
  },
  reducedMotionDuration: 0.5,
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
