"use client";

/* eslint-disable @next/next/no-img-element */

import { DateRevealContent } from "@/components/interactive/DateRevealContent";
import { ScratchCanvas } from "@/components/interactive/ScratchCanvas";
import { ElegantButton } from "@/components/shared/ElegantButton";
import { getAsset } from "@/config/assets";
import { dateRevealConfig } from "@/config/date-reveal";
import type { ScratchRevealApi } from "@/hooks/useScratchReveal";
import { layerStyle } from "@/config/layers";

export function ScratchCard({
  api,
  showProgress = false,
}: {
  api: ScratchRevealApi;
  showProgress?: boolean;
}) {
  const frame = getAsset(dateRevealConfig.assets.frame);
  const { copy } = dateRevealConfig;
  const labelVisible = !api.revealed && api.progress < 0.08;

  return (
    <div className="mx-auto w-full max-w-[17.5rem]">
      <div className="relative aspect-[0.9] w-full">
        {/* Frame under content so any baked center fill cannot wash out the date */}
        {frame?.optimizedPath ? (
          <img
            src={frame.variants?.["768"] ?? frame.optimizedPath}
            alt=""
            className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-contain"
            style={layerStyle("architecturalForeground")}
            draggable={false}
            decoding="async"
          />
        ) : null}

        {/* Inner scratch aperture sits above frame center, below outer ornament ring */}
        <div
          className="absolute inset-[12%_13%_13%_13%] z-[2] overflow-hidden rounded-[40%_40%_16%_16%/26%_26%_12%_12%] shadow-[inset_0_0_0_1px_rgb(184_148_80_/0.35)]"
          style={{
            ...layerStyle("mainContent"),
            background:
              "linear-gradient(145deg, #c9a46c 0%, #e8d5a8 32%, #b8894a 58%, #dcc48a 82%, #a8743a 100%)",
          }}
        >
          <div className="absolute inset-0" aria-hidden={!api.revealed}>
            <DateRevealContent />
          </div>
          {!api.revealed ? (
            <ScratchCanvas api={api} labelVisible={labelVisible} />
          ) : null}
        </div>
      </div>

      <p className="type-caption mt-3 text-center text-[var(--color-muted-brown)]">
        {api.revealed ? "Our wedding date" : copy.scratchHint}
      </p>

      {!api.revealed ? (
        <div className="mt-3 flex justify-center">
          <ElegantButton
            variant="gold-outline"
            onClick={() => api.revealNow("button")}
            aria-label={copy.revealButton}
          >
            {copy.revealButton}
          </ElegantButton>
        </div>
      ) : null}

      {showProgress ? (
        <p className="type-caption mt-2 text-center text-[var(--text-muted)]">
          Erased {(api.progress * 100).toFixed(0)}% · threshold{" "}
          {(dateRevealConfig.scratch.revealThreshold * 100).toFixed(0)}%
        </p>
      ) : null}

      <div className="sr-only" aria-live="polite">
        {api.revealed ? "Wedding date revealed." : null}
      </div>
    </div>
  );
}
