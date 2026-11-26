"use client";

import { Volume2, VolumeX } from "lucide-react";
import { layerStyle } from "@/config/layers";

/**
 * Floating mute control — only render when playable audio exists.
 */
export function AudioControl({
  muted,
  onToggle,
}: {
  muted: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0"
      style={layerStyle("floatingUtilities")}
    >
      <div className="pointer-events-auto flex justify-end pb-[max(1rem,env(safe-area-inset-bottom))] pr-[max(1rem,env(safe-area-inset-right))]">
        <button
          type="button"
          onClick={onToggle}
          aria-label={muted ? "Unmute entrance audio" : "Mute entrance audio"}
          aria-pressed={!muted}
          className="entrance-audio-btn flex h-11 w-11 items-center justify-center rounded-full border border-[var(--ornament-gold)] bg-[rgb(101_30_44_/0.72)] text-[var(--color-silk-ivory)] shadow-[0_8px_20px_rgb(0_0_0_/0.28)] backdrop-blur-[2px] transition-opacity hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
        >
          {muted ? (
            <VolumeX className="h-5 w-5" aria-hidden />
          ) : (
            <Volume2 className="h-5 w-5" aria-hidden />
          )}
        </button>
      </div>
    </div>
  );
}
