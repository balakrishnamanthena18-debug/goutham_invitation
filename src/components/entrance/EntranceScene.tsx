"use client";

import { useEffect, useRef, type CSSProperties, type MutableRefObject, type ReactNode } from "react";
import { TempleDoorLayer } from "@/components/entrance/TempleDoorLayer";
import { getAsset } from "@/config/assets";
import { hingeOrigin, entranceAnimation } from "@/config/entrance-animation";
import { layerStyle } from "@/config/layers";
import type { EntranceSceneRefs } from "@/hooks/useEntranceSequence";

function doorBackplaneStyle(assetId: string): CSSProperties | undefined {
  const src = getAsset(assetId)?.optimizedPath;
  if (!src) return undefined;
  return {
    WebkitMaskImage: `url(${src})`,
    maskImage: `url(${src})`,
    WebkitMaskSize: "cover",
    maskSize: "cover",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
  };
}

/**
 * Layered temple stack with CSS 3D door leaves.
 * Closed look = emptyDoorway under opaque doors + frame — not the baked closed plate.
 * GSAP owns door/camera transforms via refs (not Motion).
 *
 * Important: ancestors must NOT use overflow:hidden / isolation during the door
 * swing — those flatten preserve-3d in WebKit/Blink.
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
  const readabilityRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bindRefs({
      camera: cameraRef.current,
      leftDoor: leftDoorRef.current,
      rightDoor: rightDoorRef.current,
      openDoorway: openDoorwayRef.current,
      mandap: null,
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
          transformOrigin: entranceAnimation.camera.origin,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        {/*
          Z separation is required: inward rotateY sends free edges to −Z.
          Without pushing the corridor back, swinging doors disappear behind it.
        */}
        <div
          ref={openDoorwayRef}
          className="absolute inset-0"
          style={{
            ...layerStyle("architecturalBackground"),
            transform: "translateZ(-88px)",
          }}
        >
          <TempleDoorLayer assetId="entrance.emptyDoorway" priority />
        </div>

        {/* L02–L03 — Door leaves at z≈0; hinge origins + preserve-3d */}
        <div
          ref={leftDoorRef}
          className="entrance-door-leaf absolute inset-0"
          style={{
            ...layerStyle("mainSubject"),
            transformOrigin: hingeOrigin("left"),
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
        >
          {/* Masked teak fill — blocks corridor glow through soft PNG alpha */}
          <div
            className="entrance-door-backplane"
            style={doorBackplaneStyle("entrance.leftDoor")}
            aria-hidden
          />
          <TempleDoorLayer assetId="entrance.leftDoor" priority />
        </div>
        <div
          ref={rightDoorRef}
          className="entrance-door-leaf absolute inset-0"
          style={{
            ...layerStyle("mainSubject"),
            transformOrigin: hingeOrigin("right"),
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
        >
          <div
            className="entrance-door-backplane"
            style={doorBackplaneStyle("entrance.rightDoor")}
            aria-hidden
          />
          <TempleDoorLayer assetId="entrance.rightDoor" priority />
        </div>

        {/* Hinge + threshold seals — plug micro-gaps without affecting leaf art */}
        <div
          className="entrance-hinge-seal entrance-hinge-seal--left"
          style={{
            ...layerStyle("mainSubject"),
            left: `${(entranceAnimation.hinge.left.x - 0.004) * 100}%`,
            top: `${entranceAnimation.doorBox.y * 100}%`,
            height: `${entranceAnimation.doorBox.h * 100}%`,
            transform: "translateZ(8px)",
          }}
          aria-hidden
        />
        <div
          className="entrance-hinge-seal entrance-hinge-seal--right"
          style={{
            ...layerStyle("mainSubject"),
            left: `${(entranceAnimation.hinge.right.x - 0.004) * 100}%`,
            top: `${entranceAnimation.doorBox.y * 100}%`,
            height: `${entranceAnimation.doorBox.h * 100}%`,
            transform: "translateZ(8px)",
          }}
          aria-hidden
        />
        <div
          className="entrance-threshold-seal"
          style={{
            ...layerStyle("mainSubject"),
            left: `${entranceAnimation.doorBox.x * 100}%`,
            width: `${entranceAnimation.doorBox.w * 100}%`,
            top: `${(entranceAnimation.bottomThresholdY - 0.012) * 100}%`,
            transform: "translateZ(10px)",
          }}
          aria-hidden
        />

        {/* L04 — Frame stays in front of swinging leaves */}
        <div
          className="absolute inset-0"
          style={{
            ...layerStyle("architecturalForeground"),
            transform: "translateZ(28px)",
          }}
        >
          <TempleDoorLayer assetId="entrance.doorFrame" priority />
        </div>

        {atmosphere}
      </div>

      {/* Fixed 2D masks outside the camera — cover side/bottom spill without flattening 3D */}
      <div className="entrance-bleed-mask entrance-bleed-mask--left" aria-hidden />
      <div className="entrance-bleed-mask entrance-bleed-mask--right" aria-hidden />
      <div className="entrance-bleed-mask entrance-bleed-mask--bottom" aria-hidden />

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

export type ParticleCountRef = MutableRefObject<number>;
