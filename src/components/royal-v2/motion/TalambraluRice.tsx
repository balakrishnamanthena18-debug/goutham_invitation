"use client";

import { useEffect, useRef } from "react";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

type Grain = {
  x: number;
  y: number;
  vy: number;
  vx: number;
  r: number;
  rot: number;
  vr: number;
  a: number;
};

/**
 * Canvas rice shower — complements the static illustrated rice in the plate.
 * Pauses when the host section leaves the viewport.
 */
export function TalambraluRice({ active = true }: { active?: boolean }) {
  const reduce = useSafeReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce || !active) return;
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let grains: Grain[] = [];
    let raf = 0;
    let running = true;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (n: number) => {
      const { width } = host.getBoundingClientRect();
      for (let i = 0; i < n; i++) {
        grains.push({
          x: width * (0.22 + Math.random() * 0.56),
          y: -8 - Math.random() * 40,
          vy: 1.4 + Math.random() * 2.2,
          vx: -0.6 + Math.random() * 1.2,
          r: 1.2 + Math.random() * 2.2,
          rot: Math.random() * Math.PI,
          vr: -0.08 + Math.random() * 0.16,
          a: 0.45 + Math.random() * 0.45,
        });
      }
    };

    const tick = () => {
      if (!running) return;
      const { width, height } = host.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);
      if (visible) {
        if (grains.length < 55) spawn(3);
        for (const g of grains) {
          g.vy += 0.035;
          g.y += g.vy;
          g.x += g.vx;
          g.rot += g.vr;
          ctx.save();
          ctx.translate(g.x, g.y);
          ctx.rotate(g.rot);
          ctx.fillStyle = `rgba(232, 188, 74, ${g.a})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, g.r * 0.55, g.r, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        grains = grains.filter((g) => g.y < height + 20);
      }
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (!visible) grains = [];
      },
      { threshold: 0.15 },
    );
    io.observe(host);
    resize();
    spawn(24);
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [active, reduce]);

  if (reduce || !active) return null;

  return (
    <div ref={hostRef} className="illu-layer illu-layer--rice" aria-hidden>
      <canvas ref={canvasRef} className="illu-rice-canvas" />
    </div>
  );
}
