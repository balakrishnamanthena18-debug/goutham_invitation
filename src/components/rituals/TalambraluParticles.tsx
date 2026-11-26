"use client";

import { useEffect, useRef, useState } from "react";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { emitTalambraluRevealed } from "@/lib/ritual-events";

type Grain = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  w: number;
  h: number;
  life: number;
  maxLife: number;
  color: string;
};

const COLORS = ["#f4e4b8", "#e8c56a", "#d4a84b", "#f7edd0", "#c9923a"];

function makeGrains(count: number, w: number, h: number): Grain[] {
  const grains: Grain[] = [];
  for (let i = 0; i < count; i += 1) {
    grains.push({
      x: w * (0.25 + Math.random() * 0.5),
      y: h * (0.08 + Math.random() * 0.12),
      vx: (Math.random() - 0.5) * 1.4,
      vy: 1.2 + Math.random() * 2.4,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.12,
      w: 2.2 + Math.random() * 2.6,
      h: 5 + Math.random() * 4,
      life: 0,
      maxLife: 90 + Math.floor(Math.random() * 40),
      color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
    });
  }
  return grains;
}

/**
 * Short ceremonial rice-grain shower for Talambralu.
 * Procedural elongated grains (not petals / confetti).
 * Remount via `key` from the parent to replay.
 */
export function TalambraluParticles({ active }: { active: boolean }) {
  const reduce = useSafeReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [finished, setFinished] = useState(false);
  const play = active && !reduce && !finished;

  useEffect(() => {
    if (!active || reduce || finished) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    emitTalambraluRevealed();

    let raf = 0;
    let grains: Grain[] = [];
    let stopped = false;

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent?.clientWidth ?? 320;
      const h = parent?.clientHeight ?? 280;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      grains = makeGrains(48, w, h);
    };

    resize();
    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    const tick = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      let alive = 0;
      for (const g of grains) {
        g.life += 1;
        if (g.life > g.maxLife) continue;
        alive += 1;
        g.vy += 0.045;
        g.x += g.vx;
        g.y += g.vy;
        g.rot += g.vr;
        const t = g.life / g.maxLife;
        const alpha = t < 0.15 ? t / 0.15 : Math.max(0, 1 - (t - 0.55) / 0.45);
        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate(g.rot);
        ctx.globalAlpha = alpha * 0.9;
        ctx.fillStyle = g.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, g.w / 2, g.h / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (alive === 0) {
        stopped = true;
        setFinished(true);
        return;
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);

    // Hard stop ~2.4s
    const kill = window.setTimeout(() => {
      if (!stopped) setFinished(true);
    }, 2400);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(kill);
      window.removeEventListener("resize", onResize);
    };
  }, [active, reduce, finished]);

  if (!play) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[9]"
      aria-hidden
    />
  );
}
