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

const THEME_KEY: EntranceAudioKey = "wedding-theme";

/**
 * Invitation audio bus — looping wedding theme on Open Invitation,
 * with mute/unmute that persists across Screen 1 → Screen 2.
 */
export function useEntranceAudio() {
  const [muted, setMuted] = useState(true);
  const [unlocked, setUnlocked] = useState(false);
  const [availability, setAvailability] = useState<AudioAvailability[]>([]);
  const elementsRef = useRef<Partial<Record<EntranceAudioKey, HTMLAudioElement>>>(
    {},
  );
  const mutedRef = useRef(true);

  useEffect(() => {
    mutedRef.current = muted;
    Object.values(elementsRef.current).forEach((el) => {
      if (el) el.muted = muted;
    });
  }, [muted]);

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
          available = res.ok && Number(res.headers.get("content-length") || "1") > 0;
        } catch {
          available = false;
        }
        results.push({ key, path, available });
        if (available && typeof window !== "undefined") {
          const el = new Audio(path);
          el.preload = key === THEME_KEY ? "auto" : "metadata";
          el.loop = Boolean(entranceAudioManifest[key].loop);
          el.muted = mutedRef.current;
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

  const playable =
    availability.some((a) => a.key === THEME_KEY && a.available) ||
    availability.some((a) => a.available);

  const unlock = useCallback(() => {
    setUnlocked(true);
    setMuted(false);
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => !m);
  }, []);

  /** Start looping theme from a user gesture (Open Invitation). */
  const startInvitationMusic = useCallback(() => {
    setUnlocked(true);
    setMuted(false);
    mutedRef.current = false;

    const theme = elementsRef.current[THEME_KEY];
    if (!theme) return false;

    theme.loop = true;
    theme.muted = false;
    theme.volume = 0.85;
    if (theme.paused || theme.ended) {
      theme.currentTime = 0;
    }
    void theme.play().catch(() => {
      /* browser may still block — mute control stays available once unlocked */
    });
    return true;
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
      const [key, meta] = entry;
      const el = elementsRef.current[key];
      if (!el) return;
      if (meta.loop) {
        el.loop = true;
        if (!el.paused) return;
      } else {
        el.currentTime = 0;
      }
      el.muted = muted;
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
    startInvitationMusic,
    emit,
  };
}
