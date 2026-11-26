"use client";

import { useEffect, useRef } from "react";
import {
  entranceEffectsConfig,
  mulberry32,
  qualityProfiles,
  type EffectsQuality,
} from "@/config/entrance-effects";
import { layerStyle } from "@/config/layers";

type Dust = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  o: number;
  phase: number;
};

export function GoldenDust({
  enabled = true,
  quality = "standard",
  reducedMotion = false,
  paused = false,
}: {
  enabled?: boolean;
  quality?: EffectsQuality;
  reducedMotion?: boolean;
  paused?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const profile = qualityProfiles[quality];

  useEffect(() => {
    if (!enabled || reducedMotion || !profile.dustEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rand = mulberry32(0xd057);
    let particles: Dust[] = [];
    let raf = 0;
    let running = true;
    let last = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed(w, h);
    };

    const seed = (w: number, h: number) => {
      const n = profile.dustParticles;
      const { minSizePx, maxSizePx, opacity } = entranceEffectsConfig.dust;
      particles = Array.from({ length: n }, () => ({
        x: rand() * w,
        y: rand() * h,
        r: minSizePx + rand() * (maxSizePx - minSizePx),
        vx: (rand() - 0.5) * 6,
        vy: 4 + rand() * 10,
        o: opacity * (0.45 + rand() * 0.55),
        phase: rand() * Math.PI * 2,
      }));
    };

    const tick = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(tick);
      if (paused || document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.phase += dt * 1.2;
        p.x += (p.vx + Math.sin(p.phase) * 4) * dt;
        p.y += p.vy * dt;
        if (p.y > h + 4) {
          p.y = -4;
          p.x = rand() * w;
        }
        if (p.x < -4) p.x = w + 4;
        if (p.x > w + 4) p.x = -4;
        const pulse = 0.75 + 0.25 * Math.sin(p.phase * 1.7);
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 214, 150, ${p.o * pulse})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    raf = requestAnimationFrame(tick);
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [enabled, paused, profile.dustEnabled, profile.dustParticles, quality, reducedMotion]);

  if (!enabled || reducedMotion || !profile.dustEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0"
      style={layerStyle("ambientEffects")}
      aria-hidden
    />
  );
}
