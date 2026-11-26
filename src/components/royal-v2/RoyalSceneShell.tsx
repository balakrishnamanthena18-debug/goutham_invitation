"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import {
  sceneMotionDefaults,
  type SceneMotionLayers,
  type SceneMotionPreset,
} from "@/config/illustrated-motion";
import { DeepamFlames } from "@/components/royal-v2/motion/DeepamFlames";
import { EmberDrift } from "@/components/royal-v2/motion/EmberDrift";
import { GarlandSway } from "@/components/royal-v2/motion/GarlandSway";
import { IllustratedPetals } from "@/components/royal-v2/motion/IllustratedPetals";
import { SceneAtmosphere } from "@/components/royal-v2/motion/SceneAtmosphere";
import { TalambraluRice } from "@/components/royal-v2/motion/TalambraluRice";

type Tone = "light" | "dark" | "fire";

export function RoyalSceneShell({
  id,
  ariaLabel,
  imageSrc,
  imageAlt,
  children,
  tone = "light",
  motionPreset = "ritual",
  layers,
  imagePosition,
  className = "",
}: {
  id: string;
  ariaLabel: string;
  imageSrc: string;
  imageAlt: string;
  children: ReactNode;
  tone?: Tone;
  motionPreset?: SceneMotionPreset;
  layers?: SceneMotionLayers;
  imagePosition?: string;
  className?: string;
}) {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35, once: false });
  const defaults = sceneMotionDefaults[motionPreset];
  const activeLayers = { ...defaults.layers, ...layers };
  const position = imagePosition ?? defaults.imagePosition;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const driftY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["-2.5%", "2.5%"],
  );

  const isRomantic = motionPreset === "romantic";

  return (
    <section
      ref={ref}
      id={id}
      aria-label={ariaLabel}
      className={`royal-scene royal-scene--${tone} royal-scene--${motionPreset} ${className}`}
      data-royal-scene={id}
      data-motion={motionPreset}
    >
      <div className="royal-scene__stage">
        {/* L0 — illustrated plate + restrained camera (couple: timed cinematic push) */}
        <motion.div
          className="royal-scene__media"
          style={isRomantic ? undefined : { y: driftY }}
          initial={
            reduce || !isRomantic
              ? false
              : { scale: 1.16, y: "-3.5%" }
          }
          animate={
            reduce
              ? { scale: 1, y: "0%" }
              : isRomantic
                ? inView
                  ? {
                      /* 0–1s architecture · 1–3s warm settle · 3–5s rest */
                      scale: [1.16, 1.1, 1.05, 1.03],
                      y: ["-3.5%", "-2%", "-0.6%", "0%"],
                    }
                  : { scale: 1.16, y: "-3.5%" }
                : {
                    scale:
                      defaults.camera === "push"
                        ? inView
                          ? 1.045
                          : 1.08
                        : defaults.camera === "pull"
                          ? inView
                            ? 1.02
                            : 1.07
                          : defaults.camera === "drift"
                            ? 1.03
                            : 1.02,
                  }
          }
          transition={
            isRomantic
              ? {
                  duration: 5,
                  times: [0, 0.2, 0.55, 1],
                  ease: [0.16, 1, 0.3, 1],
                }
              : { duration: 2.4, ease: [0.16, 1, 0.3, 1] }
          }
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={imageAlt}
            className="royal-scene__image"
            style={{ objectPosition: position }}
            decoding="async"
            loading="lazy"
          />
        </motion.div>

        <div className="royal-scene__veil" aria-hidden />

        {/* L1 — atmosphere */}
        {activeLayers.atmosphere ? (
          <SceneAtmosphere
            tone={tone === "fire" ? "fire" : tone === "dark" ? "sacred" : "warm"}
          />
        ) : null}

        {/* L2 — ceremonial ornaments */}
        {activeLayers.garland ? (
          <GarlandSway mode={isRomantic ? "sides" : "full"} />
        ) : null}
        {activeLayers.flames ? (
          <DeepamFlames positions={motionPreset === "fire" ? "altar" : "corners"} />
        ) : null}

        {/* L3 / L4 — particles */}
        {activeLayers.petals ? (
          <IllustratedPetals
            density={isRomantic ? "soft" : "soft"}
            startDelay={isRomantic ? 1 : 0}
          />
        ) : null}
        {activeLayers.rice ? <TalambraluRice active={inView} /> : null}
        {activeLayers.embers ? <EmberDrift /> : null}

        {/* L5 — typography / UI */}
        <div className="royal-scene__content">{children}</div>
      </div>
    </section>
  );
}
