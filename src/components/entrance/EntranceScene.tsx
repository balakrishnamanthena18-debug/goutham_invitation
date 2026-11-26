"use client";

import { useEffect, useRef, type MutableRefObject, type ReactNode } from "react";
import { TempleDoorLayer } from "@/components/entrance/TempleDoorLayer";
import { hingeOrigin, entranceAnimation } from "@/config/entrance-animation";
import { layerStyle } from "@/config/layers";
import type { EntranceSceneRefs } from "@/hooks/useEntranceSequence";

/**
 * Layered temple stack with CSS 3D door leaves.
 * Closed look = emptyDoorway under opaque doors + frame — not the baked closed plate.
 * GSAP owns door/camera transforms via refs (not Motion).
 */
export function EntranceScene({
  bindRefs,
  showHingeOverlay = false,
  atmosphere = null,
}: {
  bindRefs: (partial: Partial<EntranceSceneRefs>) => void;
  showHingeOverlay?: boolean;
  /** Mounted inside the camera wrapper (tracks cinematic scale). */
  atmosphere?: ReactNode;
}) {
  const cameraRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const openDoorwayRef = useRef<HTMLDivElement>(null);
  const mandapRef = useRef<HTMLDivElement>(null);
  const readabilityRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bindRefs({
      camera: cameraRef.current,
      leftDoor: leftDoorRef.current,
      rightDoor: rightDoorRef.current,
      openDoorway: openDoorwayRef.current,
      mandap: mandapRef.current,
      readability: readabilityRef.current,
    });
  }, [bindRefs]);

  return (
    <div
      className="entrance-stage entrance-perspective absolute inset-0"
      style={{
        perspective: `${entranceAnimation.perspectivePx}px`,
        perspectiveOrigin: entranceAnimation.perspectiveOrigin,
        transformStyle: "preserve-3d",
      }}
      aria-hidden
    >
      <div
        ref={cameraRef}
        className="entrance-camera absolute inset-0"
        style={{
          transformOrigin: "50% 48%",
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        {/* 1. Inner mandap */}
        <div
          ref={mandapRef}
          className="absolute inset-0"
          style={{ ...layerStyle("baseBackground"), opacity: 0 }}
        >
          <TempleDoorLayer assetId="entrance.innerMandap" priority />
        </div>

        {/* 2. Aperture-masked open doorway — always under doors */}
        <div
          ref={openDoorwayRef}
          className="absolute inset-0"
          style={layerStyle("architecturalBackground")}
        >
          <TempleDoorLayer assetId="entrance.emptyDoorway" priority />
        </div>

        {/* 3–4. Independent door leaves (full-canvas alpha, hinge origins) */}
        <div
          ref={leftDoorRef}
          className="entrance-door-leaf absolute inset-0"
          style={{
            ...layerStyle("mainSubject"),
            transformOrigin: hingeOrigin("left"),
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
            willChange: "transform",
          }}
        >
          <TempleDoorLayer assetId="entrance.leftDoor" priority />
        </div>
        <div
          ref={rightDoorRef}
          className="entrance-door-leaf absolute inset-0"
          style={{
            ...layerStyle("mainSubject"),
            transformOrigin: hingeOrigin("right"),
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
            willChange: "transform",
          }}
        >
          <TempleDoorLayer assetId="entrance.rightDoor" priority />
        </div>

        {/* 5. Stationary architecture — occludes rotating doors */}
        <div
          className="absolute inset-0"
          style={layerStyle("architecturalForeground")}
        >
          <TempleDoorLayer assetId="entrance.doorFrame" priority />
        </div>

        {/* 5b. Atmosphere (flames / petals / dust) — after frame so lamps sit on architecture */}
        {atmosphere}
      </div>

      {/* 6. Readability (fades with typography; outside camera zoom) */}
      <div
        ref={readabilityRef}
        className="entrance-readability pointer-events-none absolute inset-0"
        style={layerStyle("readabilityOverlay")}
      />

      {showHingeOverlay ? (
        <div
          className="pointer-events-none absolute inset-0"
          style={layerStyle("floatingUtilities")}
          aria-hidden
        >
          <span
            className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber-300 bg-red-500/80"
            style={{
              left: `${entranceAnimation.hinge.left.x * 100}%`,
              top: `${entranceAnimation.hinge.left.y * 100}%`,
            }}
          />
          <span
            className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber-300 bg-red-500/80"
            style={{
              left: `${entranceAnimation.hinge.right.x * 100}%`,
              top: `${entranceAnimation.hinge.right.y * 100}%`,
            }}
          />
        </div>
      ) : null}
    </div>
  );
}

/** Helper type for lab particle counters */
export type ParticleCountRef = MutableRefObject<number>;
