"use client";

import type { ScratchRevealApi } from "@/hooks/useScratchReveal";
import { dateRevealConfig } from "@/config/date-reveal";

/**
 * Canvas foil layer — pointer scratching with touch-action isolated to this surface.
 */
export function ScratchCanvas({
  api,
  labelVisible,
}: {
  api: ScratchRevealApi;
  labelVisible: boolean;
}) {
  const {
    containerRef,
    canvasRef,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
  } = api;
  const { copy } = dateRevealConfig;

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full touch-none cursor-crosshair"
        style={{ touchAction: "none" }}
        aria-label="Scratch gently to reveal the wedding date"
        role="img"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      />

      {labelVisible ? (
        <div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
          aria-hidden
        >
          <p
            className="whitespace-pre-line text-[clamp(1.35rem,5.5vw,1.85rem)] leading-tight text-[var(--color-deep-burgundy)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {copy.scratchLabel}
          </p>
          <p className="type-eyebrow mt-3 tracking-[0.28em] text-[var(--color-rosewood)]/90">
            {copy.scratchCaption}
          </p>
        </div>
      ) : null}
    </div>
  );
}
