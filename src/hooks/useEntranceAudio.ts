"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  entranceAudioManifest,
  type EntranceAudioEvent,
  type EntranceAudioKey,
} from "@/config/entrance-audio";

export type AudioAvailability = {
  key: EntranceAudioKey;
  path: string;
  available: boolean;
};

/**
 * Lightweight entrance audio bus for Phase 04D.
 * Inactive when files are missing. Designed to hand off to Phase 13.
 */
export function useEntranceAudio() {
  const [muted, setMuted] = useState(true);
  const [unlocked, setUnlocked] = useState(false);
  const [availability, setAvailability] = useState<AudioAvailability[]>([]);
  const elementsRef = useRef<Partial<Record<EntranceAudioKey, HTMLAudioElement>>>(
    {},
  );

  useEffect(() => {
    let cancelled = false;
    const keys = Object.keys(entranceAudioManifest) as EntranceAudioKey[];

    async function probe() {
      const results: AudioAvailability[] = [];
      for (const key of keys) {
        const path = entranceAudioManifest[key].path;
        let available = false;
        try {
          const res = await fetch(path, { method: "HEAD" });
          available = res.ok;
        } catch {
          available = false;
        }
        results.push({ key, path, available });
        if (available && typeof window !== "undefined") {
          const el = new Audio(path);
          el.preload = "none";
          elementsRef.current[key] = el;
        }
      }
      if (!cancelled) setAvailability(results);
    }

    void probe();
    return () => {
      cancelled = true;
      Object.values(elementsRef.current).forEach((el) => {
        el?.pause();
      });
      elementsRef.current = {};
    };
  }, []);

  const playable = availability.some((a) => a.available);

  const unlock = useCallback(() => {
    setUnlocked(true);
    setMuted(false);
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => !m);
  }, []);

  const emit = useCallback(
    (event: EntranceAudioEvent) => {
      if (!unlocked || muted) return;
      const entry = (
        Object.entries(entranceAudioManifest) as [
          EntranceAudioKey,
          (typeof entranceAudioManifest)[EntranceAudioKey],
        ][]
      ).find(([, meta]) => meta.event === event);
      if (!entry) return;
      const [key] = entry;
      const el = elementsRef.current[key];
      if (!el) return;
      el.currentTime = 0;
      void el.play().catch(() => {
        /* autoplay / missing decode — stay silent */
      });
    },
    [muted, unlocked],
  );

  return {
    muted,
    unlocked,
    playable,
    availability,
    unlock,
    toggleMute,
    emit,
  };
}
