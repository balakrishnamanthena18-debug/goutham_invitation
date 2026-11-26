"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";
import { dateRevealConfig } from "@/config/date-reveal";
import { dispatchDateRevealed } from "@/lib/date-reveal-events";
import { paintGoldFoil, sampleErasedRatio } from "@/lib/scratch-coverage";

export type ScratchRevealApi = {
  revealed: boolean;
  progress: number;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  containerRef: RefObject<HTMLDivElement | null>;
  onPointerDown: (e: ReactPointerEvent<HTMLCanvasElement>) => void;
  onPointerMove: (e: ReactPointerEvent<HTMLCanvasElement>) => void;
  onPointerUp: (e: ReactPointerEvent<HTMLCanvasElement>) => void;
  onPointerCancel: (e: ReactPointerEvent<HTMLCanvasElement>) => void;
  revealNow: (method?: "button" | "scratch") => void;
  reset: () => void;
  ready: boolean;
};

function readPersisted(): boolean {
  try {
    return (
      sessionStorage.getItem(dateRevealConfig.scratch.persistenceKey) === "1"
    );
  } catch {
    return false;
  }
}

function writePersisted() {
  try {
    sessionStorage.setItem(dateRevealConfig.scratch.persistenceKey, "1");
  } catch {
    /* private mode */
  }
}

function clearPersisted() {
  try {
    sessionStorage.removeItem(dateRevealConfig.scratch.persistenceKey);
  } catch {
    /* ignore */
  }
}

function subscribeNoop() {
  return () => {};
}

export function useScratchReveal({
  reducedMotion = false,
  enabled = true,
}: {
  reducedMotion?: boolean;
  enabled?: boolean;
} = {}): ScratchRevealApi {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const drawingRef = useRef(false);
  const lastRef = useRef<{ x: number; y: number } | null>(null);
  const completedRef = useRef(false);
  const measurePendingRef = useRef(false);
  const restoredNotifiedRef = useRef(false);

  const client = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const persisted = useSyncExternalStore(
    subscribeNoop,
    readPersisted,
    () => false,
  );

  const [localRevealed, setLocalRevealed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const revealed = localRevealed || persisted;

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const cssW = Math.max(1, Math.floor(rect.width));
    const cssH = Math.max(1, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(cssW * dpr);
    canvas.height = Math.floor(cssH * dpr);
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH}px`;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintGoldFoil(ctx, cssW, cssH);
    setReady(true);
  }, []);

  const complete = useCallback(
    (method: "scratch" | "button" | "restored") => {
      if (completedRef.current && method !== "restored") return;
      completedRef.current = true;
      setLocalRevealed(true);
      setProgress(1);
      writePersisted();
      dispatchDateRevealed({ method, reducedMotion });

      const canvas = canvasRef.current;
      if (!canvas) return;
      const fadeMs = reducedMotion ? 120 : dateRevealConfig.scratch.foilFadeMs;
      canvas.style.transition = `opacity ${fadeMs}ms ease`;
      canvas.style.opacity = "0";
      canvas.style.pointerEvents = "none";
    },
    [reducedMotion],
  );

  const measure = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || completedRef.current) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ratio = sampleErasedRatio(
      ctx,
      canvas.width,
      canvas.height,
      Math.max(1, Math.floor(dateRevealConfig.scratch.sampleStep * dpr)),
    );
    setProgress(ratio);
    if (ratio >= dateRevealConfig.scratch.revealThreshold) {
      complete("scratch");
    }
  }, [complete]);

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas || completedRef.current || !enabled) return;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const radius = dateRevealConfig.scratch.brushRadiusCss;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = radius * 2;
      ctx.strokeStyle = "rgba(0,0,0,1)";
      ctx.fillStyle = "rgba(0,0,0,1)";

      const last = lastRef.current;
      if (last) {
        ctx.beginPath();
        ctx.moveTo(last.x, last.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      lastRef.current = { x, y };

      if (!measurePendingRef.current) {
        measurePendingRef.current = true;
        window.requestAnimationFrame(() => {
          measurePendingRef.current = false;
          measure();
        });
      }
    },
    [enabled, measure],
  );

  const onPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLCanvasElement>) => {
      if (completedRef.current || !enabled) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      drawingRef.current = true;
      lastRef.current = null;
      scratchAt(e.clientX, e.clientY);
    },
    [enabled, scratchAt],
  );

  const onPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLCanvasElement>) => {
      if (!drawingRef.current) return;
      scratchAt(e.clientX, e.clientY);
    },
    [scratchAt],
  );

  const endStroke = useCallback((e: ReactPointerEvent<HTMLCanvasElement>) => {
    drawingRef.current = false;
    lastRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
  }, []);

  const revealNow = useCallback(
    (method: "button" | "scratch" = "button") => {
      complete(method);
    },
    [complete],
  );

  const reset = useCallback(() => {
    completedRef.current = false;
    restoredNotifiedRef.current = false;
    clearPersisted();
    setLocalRevealed(false);
    setProgress(0);
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.transition = "none";
      canvas.style.opacity = "1";
      canvas.style.pointerEvents = "auto";
    }
    paintFoil();
  }, [paintFoil]);

  useEffect(() => {
    if (!client) return;

    if (persisted) {
      completedRef.current = true;
      if (!restoredNotifiedRef.current) {
        restoredNotifiedRef.current = true;
        dispatchDateRevealed({ method: "restored", reducedMotion });
      }
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.style.opacity = "0";
        canvas.style.pointerEvents = "none";
      }
      return;
    }

    // Defer paint until layout exists
    const id = window.requestAnimationFrame(() => paintFoil());
    return () => window.cancelAnimationFrame(id);
  }, [client, persisted, paintFoil, reducedMotion]);

  useEffect(() => {
    if (!client || revealed || persisted) return;
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    let lastW = 0;
    let lastH = 0;
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || completedRef.current) return;
      const { width, height } = entry.contentRect;
      if (
        Math.abs(width - lastW) < 2 &&
        Math.abs(height - lastH) < 2 &&
        lastW > 0
      ) {
        return;
      }
      lastW = width;
      lastH = height;
      paintFoil();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [client, revealed, persisted, paintFoil]);

  return {
    revealed,
    progress: revealed ? 1 : progress,
    canvasRef,
    containerRef,
    onPointerDown,
    onPointerMove,
    onPointerUp: endStroke,
    onPointerCancel: endStroke,
    revealNow,
    reset,
    ready: ready || persisted,
  };
}
