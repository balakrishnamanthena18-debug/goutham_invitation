"use client";

import { useEffect, useMemo, useState } from "react";
import type { EntrancePhase } from "@/config/entrance-animation";
import {
  effectsActiveForPhase,
  type EffectsQuality,
} from "@/config/entrance-effects";

export function useAmbientEffects(
  phase: EntrancePhase,
  reducedMotion: boolean | null,
  qualityOverride?: EffectsQuality | null,
) {
  /**
   * Stable default for SSR + first client paint.
   * Lab passes qualityOverride; production stays on standard unless overridden.
   */
  const quality: EffectsQuality = qualityOverride ?? "standard";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const reduce = Boolean(reducedMotion);
  const flags = useMemo(() => effectsActiveForPhase(phase), [phase]);

  return {
    quality,
    mounted,
    reducedMotion: reduce,
    flames: flags.flames && !reduce,
    flamesEnabled: flags.flames,
    ambientPetals: flags.ambientPetals && !reduce,
    shower: flags.shower && !reduce,
    dust: flags.dust && !reduce,
    illumination: flags.illumination,
    illuminationEnabled: true,
  };
}
