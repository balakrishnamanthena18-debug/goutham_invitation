"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

type IntroMugguCeremonyProps = {
  active: boolean;
  duration?: number;
  onComplete?: () => void;
};

/**
 * Full-screen muggu ceremony — plays alone after Screen 1 vanishes, before Screen 2.
 */
export function IntroMugguCeremony({
  active,
  duration = 2.4,
  onComplete,
}: IntroMugguCeremonyProps) {
  const reduce = useSafeReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const pathsRef = useRef<SVGGElement>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    if (!active) {
      doneRef.current = false;
      return;
    }

    const root = rootRef.current;
    const group = pathsRef.current;
    if (!root || !group) return;

    const paths = Array.from(
      group.querySelectorAll("path, polygon, circle, line"),
    );
    doneRef.current = false;

    if (reduce) {
      gsap.set(root, { opacity: 1 });
      gsap.set(paths, { strokeDashoffset: 0, opacity: 1 });
      const t = window.setTimeout(() => {
        if (!doneRef.current) {
          doneRef.current = true;
          onComplete?.();
        }
      }, 320);
      return () => window.clearTimeout(t);
    }

    paths.forEach((node) => {
      const el = node as SVGGeometryElement;
      const len =
        typeof el.getTotalLength === "function" ? el.getTotalLength() : 420;
      gsap.set(el, {
        strokeDasharray: len,
        strokeDashoffset: len,
        opacity: 1,
      });
    });

    const mark = root.querySelector(".intro-muggu-ceremony-mark");
    gsap.set(root, { opacity: 0 });
    if (mark) gsap.set(mark, { opacity: 0, scale: 0.88 });

    const tl = gsap.timeline({
      onComplete: () => {
        if (doneRef.current) return;
        doneRef.current = true;
        onComplete?.();
      },
    });

    tl.to(root, { opacity: 1, duration: 0.4, ease: "power2.out" });
    if (mark) {
      tl.to(
        mark,
        { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" },
        0.15,
      );
    }
    tl.to(
      paths,
      {
        strokeDashoffset: 0,
        duration: Math.max(1.25, duration - 0.85),
        ease: "power2.inOut",
        stagger: 0.07,
      },
      0.28,
    );
    tl.to({}, { duration: 0.4 });
    tl.to(root, {
      opacity: 0,
      duration: 0.45,
      ease: "power2.inOut",
    });

    return () => {
      tl.kill();
    };
  }, [active, duration, onComplete, reduce]);

  if (!active) return null;

  return (
    <div
      ref={rootRef}
      className="intro-muggu-ceremony intro-muggu-ceremony--stage"
      data-intro-muggu="true"
      aria-hidden
    >
      <div className="intro-muggu-ceremony-backdrop" />
      <div className="intro-muggu-ceremony-mark">
        <div className="intro-muggu-ceremony-glow" />
        <svg
          viewBox="0 0 240 240"
          className="intro-muggu-ceremony-svg"
          role="presentation"
        >
          <g
            ref={pathsRef}
            fill="none"
            stroke="rgb(255 248 230 / 0.98)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="120,18 222,120 120,222 18,120" />
            <polygon points="120,42 198,120 120,198 42,120" />
            <polygon points="120,66 174,120 120,174 66,120" />
            <circle cx="120" cy="120" r="28" />
            <circle cx="120" cy="120" r="12" />
            <line x1="120" y1="18" x2="120" y2="222" />
            <line x1="18" y1="120" x2="222" y2="120" />
            <line x1="48" y1="48" x2="192" y2="192" />
            <line x1="192" y1="48" x2="48" y2="192" />
          </g>
          <circle
            cx="120"
            cy="120"
            r="5"
            fill="rgb(255 236 180 / 0.95)"
            stroke="none"
          />
        </svg>
        <p className="intro-muggu-ceremony-label">ముగ్గు</p>
      </div>
    </div>
  );
}
