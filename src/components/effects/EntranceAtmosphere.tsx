"use client";

import type { MutableRefObject } from "react";
import { AmbientLighting } from "@/components/effects/AmbientLighting";
import { DeepamFlames } from "@/components/effects/DeepamFlames";
import { FlowerPetalField } from "@/components/effects/FlowerPetalField";
import { GoldenDust } from "@/components/effects/GoldenDust";
import { LivingTempleLife } from "@/components/entrance/LivingTempleLife";
import type { EntrancePhase } from "@/config/entrance-animation";
import type { EffectsQuality } from "@/config/entrance-effects";
import { useAmbientEffects } from "@/hooks/useAmbientEffects";

/**
 * Production atmosphere stack — responds to entrance phase.
 * Mount inside the camera wrapper so effects track cinematic scale.
 */
export function EntranceAtmosphere({
  phase,
  reducedMotion,
  qualityOverride = null,
  paused = false,
  showFlameAnchors = false,
  toggles,
  particleCountRef,
}: {
  phase: EntrancePhase;
  reducedMotion: boolean | null;
  qualityOverride?: EffectsQuality | null;
  paused?: boolean;
  showFlameAnchors?: boolean;
  toggles?: {
    flames?: boolean;
    petals?: boolean;
    dust?: boolean;
    illumination?: boolean;
    living?: boolean;
  };
  particleCountRef?: MutableRefObject<number>;
}) {
  const fx = useAmbientEffects(phase, reducedMotion, qualityOverride);
  const livingEnabled = toggles?.living ?? true;

  const living = livingEnabled ? (
    <LivingTempleLife phase={phase} reducedMotion={fx.reducedMotion} />
  ) : null;

  // Defer particle VFX until after mount to prevent hydration mismatches.
  // Living overlays stay mounted so the closed-door temple is immediately alive.
  if (!fx.mounted) {
    return (
      <>
        <AmbientLighting
          mode={fx.illumination}
          enabled={toggles?.illumination ?? fx.illuminationEnabled}
        />
        {living}
      </>
    );
  }

  return (
    <>
      <AmbientLighting
        mode={fx.illumination}
        enabled={toggles?.illumination ?? fx.illuminationEnabled}
      />
      {living}
      <GoldenDust
        enabled={toggles?.dust ?? fx.dust}
        quality={fx.quality}
        reducedMotion={fx.reducedMotion}
        paused={paused}
      />
      <DeepamFlames
        enabled={toggles?.flames ?? fx.flamesEnabled}
        reducedMotion={fx.reducedMotion}
        quality={fx.quality}
        showAnchors={showFlameAnchors}
      />
      <FlowerPetalField
        enabled={toggles?.petals ?? (fx.ambientPetals || fx.shower)}
        shower={fx.shower}
        quality={fx.quality}
        reducedMotion={fx.reducedMotion}
        paused={paused}
        particleCountRef={particleCountRef}
      />
    </>
  );
}
