"use client";

import { motion } from "motion/react";
import type { CSSProperties } from "react";
import { getAsset } from "@/config/assets";
import type { EntrancePhase } from "@/config/entrance-animation";
import { layerStyle } from "@/config/layers";
import {
  livingEntranceAssets,
  livingEntranceLayout as L,
} from "@/config/living-entrance";

type OverlaySpec = {
  key: string;
  src: string;
  className: string;
  style: CSSProperties;
  flip?: boolean;
  origin?: string;
  rotate?: number[];
  y?: number[];
  skewX?: number[];
  duration: number;
  delay?: number;
};

function resolveSrc(assetId: string): string | null {
  const asset = getAsset(assetId);
  if (!asset || asset.status === "missing" || !asset.optimizedPath) return null;
  return asset.optimizedPath;
}

/**
 * Independent living overlays for the closed-door temple entrance.
 * Architecture plates keep baked ornaments; these layers add purposeful motion
 * (garlands, foliage, curtains, bells, muggu) without a single full-scene zoom.
 */
export function LivingTempleLife({
  phase,
  reducedMotion = false,
}: {
  phase: EntrancePhase;
  reducedMotion?: boolean | null;
}) {
  const reduce = Boolean(reducedMotion);
  const alive = phase === "closed" || phase === "preparing";
  const opening = phase !== "closed";

  const toran = resolveSrc(livingEntranceAssets.toran);
  const jasmine = resolveSrc(livingEntranceAssets.jasmineCorner);
  const banana = resolveSrc(livingEntranceAssets.bananaBorder);
  const curtains = resolveSrc(livingEntranceAssets.curtains);
  const bells = resolveSrc(livingEntranceAssets.bells);
  const garland = resolveSrc(livingEntranceAssets.garlandDisplay);

  const overlays: OverlaySpec[] = [];

  if (toran) {
    overlays.push({
      key: "toran",
      src: toran,
      className: "living-overlay living-overlay--toran",
      style: {
        left: `${L.toran.left * 100}%`,
        top: `${L.toran.top * 100}%`,
        width: `${L.toran.width * 100}%`,
        opacity: L.toran.opacity,
        mixBlendMode: L.toran.blend,
      },
      origin: "50% 0%",
      rotate: [-0.9, 1.1, -0.7, 0.8, -0.9],
      y: [0, 2, 1, 3, 0],
      duration: 7.2,
    });
  }

  if (garland) {
    overlays.push({
      key: "marigold",
      src: garland,
      className: "living-overlay living-overlay--marigold",
      style: {
        left: `${L.marigoldAccent.left * 100}%`,
        top: `${L.marigoldAccent.top * 100}%`,
        width: `${L.marigoldAccent.width * 100}%`,
        opacity: L.marigoldAccent.opacity,
        mixBlendMode: L.marigoldAccent.blend,
      },
      origin: "50% 0%",
      rotate: [0.7, -0.9, 0.5, -0.6, 0.7],
      y: [0, 3, 1, 2, 0],
      duration: 8.4,
      delay: 0.4,
    });
  }

  if (jasmine) {
    overlays.push({
      key: "jasmine-l",
      src: jasmine,
      className: "living-overlay living-overlay--jasmine",
      style: {
        left: `${L.jasmineLeft.left * 100}%`,
        top: `${L.jasmineLeft.top * 100}%`,
        width: `${L.jasmineLeft.width * 100}%`,
        opacity: L.jasmineLeft.opacity,
        mixBlendMode: L.jasmineLeft.blend,
      },
      origin: "20% 0%",
      rotate: [-1.6, 1.8, -1.2, 1.4, -1.6],
      duration: 6.6,
    });
    overlays.push({
      key: "jasmine-r",
      src: jasmine,
      className: "living-overlay living-overlay--jasmine",
      style: {
        left: `${L.jasmineRight.left * 100}%`,
        top: `${L.jasmineRight.top * 100}%`,
        width: `${L.jasmineRight.width * 100}%`,
        opacity: L.jasmineRight.opacity,
        mixBlendMode: L.jasmineRight.blend,
      },
      flip: true,
      origin: "80% 0%",
      rotate: [1.6, -1.8, 1.2, -1.4, 1.6],
      duration: 7.1,
      delay: 0.55,
    });
  }

  if (banana) {
    overlays.push({
      key: "banana-l",
      src: banana,
      className: "living-overlay living-overlay--banana",
      style: {
        left: `${L.bananaLeft.left * 100}%`,
        top: `${L.bananaLeft.top * 100}%`,
        width: `${L.bananaLeft.width * 100}%`,
        opacity: L.bananaLeft.opacity,
        mixBlendMode: L.bananaLeft.blend,
      },
      origin: "15% 20%",
      rotate: [-1.2, 1.4, -0.8, 1.1, -1.2],
      skewX: [0, 1.2, -0.6, 0.8, 0],
      duration: 9.2,
    });
    overlays.push({
      key: "banana-r",
      src: banana,
      className: "living-overlay living-overlay--banana",
      style: {
        left: `${L.bananaRight.left * 100}%`,
        top: `${L.bananaRight.top * 100}%`,
        width: `${L.bananaRight.width * 100}%`,
        opacity: L.bananaRight.opacity,
        mixBlendMode: L.bananaRight.blend,
      },
      flip: true,
      origin: "85% 20%",
      rotate: [1.2, -1.4, 0.8, -1.1, 1.2],
      skewX: [0, -1.2, 0.6, -0.8, 0],
      duration: 9.8,
      delay: 0.7,
    });
  }

  if (curtains) {
    overlays.push({
      key: "curtain-l",
      src: curtains,
      className: "living-overlay living-overlay--curtain",
      style: {
        left: `${L.curtainLeft.left * 100}%`,
        top: `${L.curtainLeft.top * 100}%`,
        width: `${L.curtainLeft.width * 100}%`,
        height: `${L.curtainLeft.height * 100}%`,
        opacity: L.curtainLeft.opacity,
        mixBlendMode: L.curtainLeft.blend,
        objectPosition: L.curtainLeft.objectPosition,
      },
      origin: "50% 0%",
      skewX: [-0.8, 1.1, -0.5, 0.9, -0.8],
      rotate: [-0.4, 0.5, -0.3, 0.4, -0.4],
      duration: 8.8,
    });
    overlays.push({
      key: "curtain-r",
      src: curtains,
      className: "living-overlay living-overlay--curtain",
      style: {
        left: `${L.curtainRight.left * 100}%`,
        top: `${L.curtainRight.top * 100}%`,
        width: `${L.curtainRight.width * 100}%`,
        height: `${L.curtainRight.height * 100}%`,
        opacity: L.curtainRight.opacity,
        mixBlendMode: L.curtainRight.blend,
        objectPosition: L.curtainRight.objectPosition,
      },
      flip: true,
      origin: "50% 0%",
      skewX: [0.8, -1.1, 0.5, -0.9, 0.8],
      rotate: [0.4, -0.5, 0.3, -0.4, 0.4],
      duration: 9.4,
      delay: 0.45,
    });
  }

  if (bells) {
    overlays.push({
      key: "bell-l",
      src: bells,
      className: "living-overlay living-overlay--bell",
      style: {
        left: `${L.bellLeft.left * 100}%`,
        top: `${L.bellLeft.top * 100}%`,
        width: `${L.bellLeft.width * 100}%`,
        opacity: L.bellLeft.opacity,
      },
      origin: "50% 0%",
      rotate: [-3.2, 3.6, -2.4, 2.8, -3.2],
      duration: 5.6,
    });
    overlays.push({
      key: "bell-r",
      src: bells,
      className: "living-overlay living-overlay--bell",
      style: {
        left: `${L.bellRight.left * 100}%`,
        top: `${L.bellRight.top * 100}%`,
        width: `${L.bellRight.width * 100}%`,
        opacity: L.bellRight.opacity,
      },
      origin: "50% 0%",
      rotate: [3.2, -3.6, 2.4, -2.8, 3.2],
      duration: 6.1,
      delay: 0.85,
    });
  }

  return (
    <div
      className={[
        "living-temple-life",
        alive ? "living-temple-life--alive" : "",
        opening ? "living-temple-life--opening" : "",
        reduce ? "living-temple-life--reduced" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={layerStyle("floralGarlands")}
      aria-hidden
      data-living-entrance="true"
    >
      <div className="living-light-breath" />

      {overlays.map((o) => (
        <div
          key={o.key}
          className="living-overlay-anchor"
          style={{
            ...o.style,
            transform: o.flip ? "scaleX(-1)" : undefined,
          }}
        >
          <motion.img
            src={o.src}
            alt=""
            className={o.className}
            style={{ transformOrigin: o.origin ?? "50% 0%" }}
            animate={
              reduce || !alive
                ? undefined
                : {
                    rotate: o.rotate,
                    y: o.y,
                    skewX: o.skewX,
                  }
            }
            transition={
              reduce || !alive
                ? undefined
                : {
                    duration: o.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: o.delay ?? 0,
                  }
            }
            decoding="async"
            draggable={false}
          />
        </div>
      ))}

      <div
        className="living-muggu"
        style={{
          left: `${L.muggu.left * 100}%`,
          top: `${L.muggu.top * 100}%`,
          width: `${L.muggu.width * 100}%`,
        }}
      >
        <svg viewBox="0 0 200 200" className="living-muggu-svg">
          <g
            className="living-muggu-draw"
            fill="none"
            stroke="rgb(255 252 245 / 0.9)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="100,16 184,100 100,184 16,100" />
            <polygon points="100,40 160,100 100,160 40,100" />
            <circle cx="100" cy="100" r="24" />
            <circle
              cx="100"
              cy="100"
              r="8"
              fill="rgb(255 252 245 / 0.78)"
              stroke="none"
            />
            <circle cx="100" cy="16" r="2.5" fill="rgb(255 252 245 / 0.92)" stroke="none" />
            <circle cx="184" cy="100" r="2.5" fill="rgb(255 252 245 / 0.92)" stroke="none" />
            <circle cx="100" cy="184" r="2.5" fill="rgb(255 252 245 / 0.92)" stroke="none" />
            <circle cx="16" cy="100" r="2.5" fill="rgb(255 252 245 / 0.92)" stroke="none" />
            <circle cx="46" cy="46" r="1.8" fill="rgb(255 252 245 / 0.82)" stroke="none" />
            <circle cx="154" cy="46" r="1.8" fill="rgb(255 252 245 / 0.82)" stroke="none" />
            <circle cx="154" cy="154" r="1.8" fill="rgb(255 252 245 / 0.82)" stroke="none" />
            <circle cx="46" cy="154" r="1.8" fill="rgb(255 252 245 / 0.82)" stroke="none" />
          </g>
        </svg>
      </div>
    </div>
  );
}
