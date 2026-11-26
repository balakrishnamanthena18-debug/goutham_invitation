"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  getCountdownParts,
  getCountdownPhase,
  type CountdownParts,
  type CountdownPhase,
} from "@/lib/wedding-date";

export type WeddingCountdownState = {
  phase: CountdownPhase;
  parts: CountdownParts;
  mounted: boolean;
};

function readState(nowMs: number): Omit<WeddingCountdownState, "mounted"> {
  return {
    phase: getCountdownPhase(nowMs),
    parts: getCountdownParts(nowMs),
  };
}

function subscribeNoop() {
  return () => {};
}

/**
 * Live countdown derived from wall clock (not decrement-only).
 * SSR-safe: returns zeros until mounted.
 */
export function useWeddingCountdown(
  nowOverrideMs?: number | null,
): WeddingCountdownState {
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const [state, setState] = useState(() => readState(0));

  useEffect(() => {
    if (!mounted) return;

    const tick = () => {
      const now =
        typeof nowOverrideMs === "number" && Number.isFinite(nowOverrideMs)
          ? nowOverrideMs
          : Date.now();
      setState(readState(now));
    };

    tick();

    if (typeof nowOverrideMs === "number") {
      return;
    }

    const id = window.setInterval(tick, 1000);
    const onVisibility = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [mounted, nowOverrideMs]);

  return { ...state, mounted };
}
