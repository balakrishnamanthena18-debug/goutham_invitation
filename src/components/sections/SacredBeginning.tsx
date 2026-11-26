"use client";

import { useEffect } from "react";
import { CeremonialArrangement } from "@/components/sacred/CeremonialArrangement";
import { SacredBlessingMessage } from "@/components/sacred/SacredBlessingMessage";
import { SacredFlame } from "@/components/sacred/SacredFlame";
import { SacredHeading } from "@/components/sacred/SacredHeading";
import { SacredScene } from "@/components/sacred/SacredScene";
import { CinematicSection } from "@/components/sections/CinematicSection";
import { SafeAreaContainer } from "@/components/shared/SafeAreaContainer";
import { sacredBeginningConfig } from "@/config/sacred-beginning";
import { emitSacredBeginningReady } from "@/lib/sacred-beginning-events";

export function SacredBeginning() {
  useEffect(() => {
    emitSacredBeginningReady();
  }, []);

  return (
    <CinematicSection
      id={sacredBeginningConfig.sectionId}
      theme="champagne"
      minHeight="comfortable"
      ariaLabel="The Sacred Beginning — auspicious ceremonial introduction"
      className="sacred-shell"
    >
      <div className="sacred-ambiance" aria-hidden />
      <div className="sacred-stage-frame relative mx-auto">
        <SacredScene />
        <SacredFlame />

        <SafeAreaContainer className="sacred-content relative z-[1] flex min-h-[85dvh] flex-col justify-between px-5 pb-14 pt-10">
          <SacredHeading />
          <CeremonialArrangement />
          <SacredBlessingMessage />
        </SafeAreaContainer>
      </div>
    </CinematicSection>
  );
}
