"use client";

import { BrideIntroduction } from "@/components/family/BrideIntroduction";
import { FamilyBlessingMessage } from "@/components/family/FamilyBlessingMessage";
import { FamilyScene } from "@/components/family/FamilyScene";
import { FamilySectionHeading } from "@/components/family/FamilySectionHeading";
import { GroomIntroduction } from "@/components/family/GroomIntroduction";
import { CinematicSection } from "@/components/sections/CinematicSection";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { SafeAreaContainer } from "@/components/shared/SafeAreaContainer";
import { familyConfig } from "@/config/family";
import { FadeIn } from "@/components/animation/FadeIn";

export function FamilyIntroduction({
  forceMonogram = false,
}: {
  forceMonogram?: boolean;
}) {
  return (
    <CinematicSection
      id={familyConfig.sectionId}
      theme="champagne"
      minHeight="comfortable"
      ariaLabel="Bride and groom family introductions"
      className="family-shell"
    >
      <div className="family-ambiance" aria-hidden />
      <div className="family-stage-frame relative mx-auto">
        <FamilyScene />

        <SafeAreaContainer className="family-content relative z-[1] flex flex-col px-5 pb-16 pt-10">
          <FamilySectionHeading />

          <div className="mt-10">
            <GroomIntroduction forceMonogram={forceMonogram} />
          </div>

          <FadeIn delay={0.05}>
            <GoldDivider
              variant="lotus"
              tone="gold"
              className="mx-auto mt-10 mb-10 opacity-85"
            />
          </FadeIn>

          <BrideIntroduction forceMonogram={forceMonogram} />

          <div className="mt-12">
            <FamilyBlessingMessage />
          </div>
        </SafeAreaContainer>
      </div>
    </CinematicSection>
  );
}
