"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { RoyalPetals } from "@/components/royal-v2/RoyalPetals";
import { RoyalFlamePair } from "@/components/royal-v2/RoyalFlamePair";

type Tone = "light" | "dark" | "fire";

export function RoyalSceneShell({
  id,
  ariaLabel,
  imageSrc,
  imageAlt,
  children,
  tone = "light",
  showPetals = false,
  showFlames = false,
  parallax = true,
  className = "",
}: {
  id: string;
  ariaLabel: string;
  imageSrc: string;
  imageAlt: string;
  children: ReactNode;
  tone?: Tone;
  showPetals?: boolean;
  showFlames?: boolean;
  parallax?: boolean;
  className?: string;
}) {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce || !parallax ? ["0%", "0%"] : ["-4%", "4%"],
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduce || !parallax ? [1, 1, 1] : [1.06, 1.02, 1.06],
  );

  return (
    <section
      ref={ref}
      id={id}
      aria-label={ariaLabel}
      className={`royal-scene royal-scene--${tone} ${className}`}
      data-royal-scene={id}
    >
      <div className="royal-scene__stage">
        <motion.div className="royal-scene__media" style={{ y, scale }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={imageAlt}
            className="royal-scene__image"
            decoding="async"
            loading="lazy"
          />
        </motion.div>
        <div className="royal-scene__veil" aria-hidden />
        {showFlames ? <RoyalFlamePair /> : null}
        {showPetals && !reduce ? <RoyalPetals /> : null}
        <div className="royal-scene__content">{children}</div>
      </div>
    </section>
  );
}
