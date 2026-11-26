"use client";

import { motion } from "motion/react";
import { illustratedOverlayAssets } from "@/config/illustrated-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const BANANA = "/wedding/courtyard/overlays/banana.webp";
const BANANA_FALLBACK = "/wedding/courtyard/overlays/banana-fallback.webp";
const BELL = "/wedding/courtyard/overlays/bell.webp";
const BELL_FALLBACK = "/wedding/courtyard/overlays/bell-fallback.webp";
const TORAN = illustratedOverlayAssets.toran;
const FLAME = illustratedOverlayAssets.flame;

/**
 * Independent living details for the grand Screen 1 plate.
 * Plate stays the scenic foundation; overlays add purposeful motion.
 */
export function IntroLivingLayers({ active = true }: { active?: boolean }) {
  const reduce = useSafeReducedMotion() || !active;

  return (
    <div className="intro-living" aria-hidden data-intro-living="true">
      {/* Distant mountains + living sky (grand depth behind temple) */}
      <div className="intro-living-sky">
        <svg
          className="intro-living-mountains"
          viewBox="0 0 400 160"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            className="intro-living-mountain intro-living-mountain--far"
            d="M0 160 L55 95 L95 120 L150 60 L210 110 L260 72 L320 118 L360 88 L400 130 L400 160 Z"
          />
          <path
            className="intro-living-mountain intro-living-mountain--near"
            d="M0 160 L40 118 L90 138 L140 92 L190 128 L240 100 L300 132 L355 108 L400 140 L400 160 Z"
          />
        </svg>

        {!reduce
          ? [
              { id: "c1", className: "intro-living-cloud intro-living-cloud--a" },
              { id: "c2", className: "intro-living-cloud intro-living-cloud--b" },
              { id: "c3", className: "intro-living-cloud intro-living-cloud--c" },
              { id: "c4", className: "intro-living-cloud intro-living-cloud--d" },
            ].map((cloud) => (
              <span key={cloud.id} className={cloud.className} />
            ))
          : null}
      </div>

      <div className="intro-living-sunrise" />
      <div className="intro-living-godrays" />

      {/* Toran / garland */}
      <motion.img
        src={TORAN}
        alt=""
        className="intro-living-overlay intro-living-toran"
        animate={
          reduce
            ? undefined
            : { rotate: [-0.9, 1.1, -0.7, 0.8, -0.9], y: [0, 3, 1, 2.5, 0] }
        }
        transition={{ duration: 7.4, repeat: Infinity, ease: "easeInOut" }}
        decoding="async"
        draggable={false}
      />

      {/* Side tassels / garland strands */}
      <motion.img
        src={illustratedOverlayAssets.tasselGarlands}
        alt=""
        className="intro-living-overlay intro-living-tassel intro-living-tassel--left"
        animate={reduce ? undefined : { rotate: [-1.6, 1.8, -1.6] }}
        transition={{ duration: 6.6, repeat: Infinity, ease: "easeInOut" }}
        decoding="async"
        draggable={false}
      />
      <motion.img
        src={illustratedOverlayAssets.tasselGarlands}
        alt=""
        className="intro-living-overlay intro-living-tassel intro-living-tassel--right"
        animate={reduce ? undefined : { rotate: [1.6, -1.8, 1.6] }}
        transition={{
          duration: 7.1,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.4,
        }}
        decoding="async"
        draggable={false}
      />

      {/* Brass bells */}
      <motion.img
        src={BELL}
        alt=""
        className="intro-living-overlay intro-living-bell intro-living-bell--left"
        onError={(e) => {
          e.currentTarget.src = BELL_FALLBACK;
        }}
        animate={reduce ? undefined : { rotate: [-3.4, 3.6, -2.5, 3.0, -3.4] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
        decoding="async"
        draggable={false}
      />
      <motion.img
        src={BELL}
        alt=""
        className="intro-living-overlay intro-living-bell intro-living-bell--right"
        onError={(e) => {
          e.currentTarget.src = BELL_FALLBACK;
        }}
        animate={reduce ? undefined : { rotate: [3.4, -3.6, 2.5, -3.0, 3.4] }}
        transition={{
          duration: 6.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.75,
        }}
        decoding="async"
        draggable={false}
      />

      {/* Banana foliage */}
      <div className="intro-living-overlay intro-living-banana intro-living-banana--left">
        <motion.img
          src={BANANA}
          alt=""
          className="intro-living-banana-img"
          onError={(e) => {
            e.currentTarget.src = BANANA_FALLBACK;
          }}
          animate={
            reduce
              ? undefined
              : {
                  rotate: [-1.4, 1.5, -1.0, 1.2, -1.4],
                  skewX: [0, 1.1, -0.5, 0.7, 0],
                }
          }
          transition={{ duration: 9.2, repeat: Infinity, ease: "easeInOut" }}
          decoding="async"
          draggable={false}
        />
      </div>
      <div className="intro-living-overlay intro-living-banana intro-living-banana--right">
        <motion.img
          src={BANANA}
          alt=""
          className="intro-living-banana-img"
          onError={(e) => {
            e.currentTarget.src = BANANA_FALLBACK;
          }}
          animate={
            reduce
              ? undefined
              : {
                  rotate: [1.4, -1.5, 1.0, -1.2, 1.4],
                  skewX: [0, -1.1, 0.5, -0.7, 0],
                }
          }
          transition={{
            duration: 9.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.55,
          }}
          decoding="async"
          draggable={false}
        />
      </div>

      {/* Deepam flames — lamps stay grounded */}
      {[
        { id: "fl", left: "6%", bottom: "7%", delay: 0 },
        { id: "fr", left: "86%", bottom: "7%", delay: 0.35 },
        { id: "ml", left: "16%", bottom: "26%", delay: 0.7 },
        { id: "mr", left: "76%", bottom: "26%", delay: 1.0 },
      ].map((f) => (
        <motion.img
          key={f.id}
          src={FLAME}
          alt=""
          className="intro-living-overlay intro-living-flame"
          style={{ left: f.left, bottom: f.bottom }}
          animate={
            reduce
              ? undefined
              : {
                  scaleY: [1, 1.12, 0.92, 1.08, 1],
                  scaleX: [1, 0.94, 1.06, 0.97, 1],
                  opacity: [0.7, 0.95, 0.68, 0.9, 0.7],
                }
          }
          transition={{
            duration: 2.35 + f.delay * 0.15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: f.delay,
          }}
          decoding="async"
          draggable={false}
        />
      ))}

      {/* Lotus pond shimmer */}
      <div className="intro-living-pond intro-living-pond--left" />
      <div className="intro-living-pond intro-living-pond--right" />

      {/* Floating petals */}
      {!reduce
        ? Array.from({ length: 10 }).map((_, i) => (
            <span
              key={`p-${i}`}
              className={`intro-living-petal intro-living-petal--${i % 3}`}
              style={{
                left: `${7 + ((i * 19) % 86)}%`,
                animationDelay: `${i * 0.65}s`,
                animationDuration: `${8.5 + (i % 4)}s`,
              }}
            />
          ))
        : null}
    </div>
  );
}
