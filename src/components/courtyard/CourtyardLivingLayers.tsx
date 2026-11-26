"use client";

import { motion } from "motion/react";
import { courtyardAssets } from "@/config/courtyard-entrance";

/**
 * Independent living overlays for the temple courtyard.
 * Plate retains baked architecture; these add purposeful motion.
 */
export function CourtyardLivingLayers({
  reducedMotion = false,
  active = true,
}: {
  reducedMotion?: boolean | null;
  active?: boolean;
}) {
  const reduce = Boolean(reducedMotion) || !active;

  return (
    <div className="courtyard-living" aria-hidden data-courtyard-living="true">
      <div className="courtyard-sunrise" />
      <div className="courtyard-godrays" />

      {/* Toran / garland sway */}
      <motion.img
        src={courtyardAssets.toran}
        alt=""
        className="courtyard-overlay courtyard-overlay--toran"
        onError={(e) => {
          e.currentTarget.src = courtyardAssets.toranFallback;
        }}
        animate={reduce ? undefined : { rotate: [-0.8, 1.0, -0.6, 0.7, -0.8], y: [0, 3, 1, 2, 0] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
        decoding="async"
        draggable={false}
      />

      {/* Brass bells — pendulum from chain top */}
      <motion.img
        src={courtyardAssets.bell}
        alt=""
        className="courtyard-overlay courtyard-overlay--bell courtyard-overlay--bell-left"
        onError={(e) => {
          e.currentTarget.src = courtyardAssets.bellFallback;
        }}
        animate={reduce ? undefined : { rotate: [-3.4, 3.8, -2.6, 3.0, -3.4] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
        decoding="async"
        draggable={false}
      />
      <motion.img
        src={courtyardAssets.bell}
        alt=""
        className="courtyard-overlay courtyard-overlay--bell courtyard-overlay--bell-right"
        onError={(e) => {
          e.currentTarget.src = courtyardAssets.bellFallback;
        }}
        animate={reduce ? undefined : { rotate: [3.4, -3.8, 2.6, -3.0, 3.4] }}
        transition={{ duration: 6.3, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        decoding="async"
        draggable={false}
      />

      {/* Banana foliage */}
      <motion.img
        src={courtyardAssets.banana}
        alt=""
        className="courtyard-overlay courtyard-overlay--banana courtyard-overlay--banana-left"
        onError={(e) => {
          e.currentTarget.src = courtyardAssets.bananaFallback;
        }}
        animate={reduce ? undefined : { rotate: [-1.3, 1.5, -0.9, 1.2, -1.3], skewX: [0, 1.1, -0.5, 0.7, 0] }}
        transition={{ duration: 9.0, repeat: Infinity, ease: "easeInOut" }}
        decoding="async"
        draggable={false}
      />
      <div className="courtyard-overlay courtyard-overlay--banana courtyard-overlay--banana-right">
        <motion.img
          src={courtyardAssets.banana}
          alt=""
          className="courtyard-overlay-img"
          onError={(e) => {
            e.currentTarget.src = courtyardAssets.bananaFallback;
          }}
          animate={reduce ? undefined : { rotate: [1.3, -1.5, 0.9, -1.2, 1.3], skewX: [0, -1.1, 0.5, -0.7, 0] }}
          transition={{ duration: 9.6, repeat: Infinity, ease: "easeInOut", delay: 0.55 }}
          decoding="async"
          draggable={false}
        />
      </div>

      {/* Deepam flames — lamps stay grounded */}
      {[
        { id: "fl", left: "7%", bottom: "9%", delay: 0 },
        { id: "fr", left: "86%", bottom: "9%", delay: 0.4 },
        { id: "ml", left: "18%", bottom: "28%", delay: 0.8 },
        { id: "mr", left: "76%", bottom: "28%", delay: 1.1 },
      ].map((f) => (
        <motion.img
          key={f.id}
          src={courtyardAssets.flame}
          alt=""
          className="courtyard-overlay courtyard-overlay--flame"
          style={{ left: f.left, bottom: f.bottom }}
          animate={
            reduce
              ? undefined
              : {
                  scaleY: [1, 1.08, 0.94, 1.05, 1],
                  scaleX: [1, 0.96, 1.04, 0.98, 1],
                  opacity: [0.72, 0.9, 0.7, 0.88, 0.72],
                }
          }
          transition={{
            duration: 2.4 + f.delay * 0.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: f.delay,
          }}
          decoding="async"
          draggable={false}
        />
      ))}

      {/* Lotus pond ripples */}
      <div className="courtyard-pond courtyard-pond--left" />
      <div className="courtyard-pond courtyard-pond--right" />

      {/* Floating petals */}
      {!reduce
        ? Array.from({ length: 10 }).map((_, i) => (
            <span
              key={`petal-${i}`}
              className={`courtyard-petal courtyard-petal--${i % 3}`}
              style={{
                left: `${8 + ((i * 17) % 84)}%`,
                animationDelay: `${i * 0.7}s`,
                animationDuration: `${9 + (i % 5)}s`,
              }}
            />
          ))
        : null}

      {/* Muggu rice-flour reveal */}
      <div className="courtyard-muggu">
        <svg viewBox="0 0 200 200" className="courtyard-muggu-svg">
          <g
            className="courtyard-muggu-draw"
            fill="none"
            stroke="rgb(255 252 245 / 0.92)"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="100,14 186,100 100,186 14,100" />
            <polygon points="100,38 162,100 100,162 38,100" />
            <circle cx="100" cy="100" r="22" />
            <circle cx="100" cy="100" r="7" fill="rgb(255 252 245 / 0.8)" stroke="none" />
            <circle cx="100" cy="14" r="2.3" fill="rgb(255 252 245 / 0.9)" stroke="none" />
            <circle cx="186" cy="100" r="2.3" fill="rgb(255 252 245 / 0.9)" stroke="none" />
            <circle cx="100" cy="186" r="2.3" fill="rgb(255 252 245 / 0.9)" stroke="none" />
            <circle cx="14" cy="100" r="2.3" fill="rgb(255 252 245 / 0.9)" stroke="none" />
          </g>
        </svg>
      </div>
    </div>
  );
}
