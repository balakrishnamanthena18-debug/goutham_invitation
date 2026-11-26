"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { getAsset } from "@/config/assets";
import {
  entranceEffectsConfig,
  mulberry32,
  qualityProfiles,
  type EffectsQuality,
  type PetalDepth,
} from "@/config/entrance-effects";
import { layerStyle } from "@/config/layers";

type Petal = {
  spriteIndex: number;
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  opacity: number;
  depth: PetalDepth;
  life: number;
  maxLife: number;
};

function depthScale(d: PetalDepth) {
  if (d === "background") return { size: 0.55, opacity: 0.45, speed: 0.7 };
  if (d === "foreground") return { size: 1.15, opacity: 0.85, speed: 1.15 };
  return { size: 0.85, opacity: 0.7, speed: 1 };
}

export function FlowerPetalField({
  enabled = true,
  shower = false,
  quality = "standard",
  reducedMotion = false,
  paused = false,
  particleCountRef,
}: {
  enabled?: boolean;
  shower?: boolean;
  quality?: EffectsQuality;
  reducedMotion?: boolean;
  paused?: boolean;
  particleCountRef?: MutableRefObject<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const profile = qualityProfiles[quality];

  useEffect(() => {
    if (!enabled || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const paths = entranceEffectsConfig.petalSpriteIds
      .map((id) => getAsset(id)?.optimizedPath)
      .filter(Boolean) as string[];
    if (paths.length === 0) return;

    const images: HTMLImageElement[] = [];
    let loaded = 0;
    let raf = 0;
    let running = true;
    let last = performance.now();
    const petals: Petal[] = [];
    const rand = mulberry32(0x7e7a11);
    const targetAmbient = profile.ambientPetals;
    const targetShower = profile.showerPetals;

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
    };

    const spawn = (w: number, h: number, depth: PetalDepth, ceremonial: boolean): Petal => {
      const d = depthScale(depth);
      const [lifeMin, lifeMax] = ceremonial
        ? entranceEffectsConfig.petals.showerLifetimeSec
        : entranceEffectsConfig.petals.ambientLifetimeSec;
      const maxLife = lifeMin + rand() * (lifeMax - lifeMin);
      const base = 14 + rand() * 22;
      return {
        spriteIndex: Math.floor(rand() * images.length),
        x: rand() * w,
        y: ceremonial ? -rand() * h * 0.35 : rand() * h,
        size: base * d.size * (ceremonial ? 1.05 : 1),
        vx: (rand() - 0.5) * 28 * d.speed,
        vy: (22 + rand() * 38) * d.speed * (ceremonial ? 1.25 : 1),
        rot: rand() * Math.PI * 2,
        vr: (rand() - 0.5) * 1.8,
        opacity: d.opacity * (0.65 + rand() * 0.35),
        depth,
        life: 0,
        maxLife,
      };
    };

    const ensureCount = (w: number, h: number) => {
      const target = shower ? targetShower : targetAmbient;
      while (petals.length < target) {
        const roll = rand();
        const depth: PetalDepth =
          roll < 0.25 ? "background" : roll > 0.82 ? "foreground" : "midground";
        petals.push(spawn(w, h, depth, shower));
      }
      if (petals.length > target) petals.length = target;
      if (particleCountRef) particleCountRef.current = petals.length;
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
      ensureCount(w, h);
      ctx.clearRect(0, 0, w, h);

      // Draw background → mid → fore for soft depth
      const order: PetalDepth[] = ["background", "midground", "foreground"];
      for (const depth of order) {
        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          if (p.depth !== depth) continue;
          p.life += dt;
          p.x += (p.vx + Math.sin(p.life * 1.3 + i) * 10) * dt;
          p.y += p.vy * dt;
          p.rot += p.vr * dt;
          const img = images[p.spriteIndex];
          if (!img) continue;
          let alpha = p.opacity;
          if (p.life > p.maxLife - 1.2) {
            alpha *= Math.max(0, (p.maxLife - p.life) / 1.2);
          }
          if (p.y > h + 40 || p.life >= p.maxLife) {
            petals[i] = spawn(w, h, p.depth, shower);
            continue;
          }
          // Keep foreground petals away from bottom CTA band
          if (p.depth === "foreground" && p.y > h * 0.82) {
            alpha *= 0.35;
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = alpha;
          ctx.drawImage(img, -p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      }
      if (particleCountRef) particleCountRef.current = petals.length;
    };

    paths.forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        loaded += 1;
        if (loaded === paths.length) {
          resize();
          ensureCount(canvas.clientWidth, canvas.clientHeight);
          raf = requestAnimationFrame(tick);
        }
      };
      img.onerror = () => {
        loaded += 1;
      };
      img.src = src;
      images.push(img);
    });

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      if (particleCountRef) particleCountRef.current = 0;
    };
  }, [
    enabled,
    paused,
    particleCountRef,
    profile.ambientPetals,
    profile.showerPetals,
    quality,
    reducedMotion,
    shower,
  ]);

  if (!enabled || reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0"
      style={layerStyle("ambientEffects")}
      aria-hidden
    />
  );
}
