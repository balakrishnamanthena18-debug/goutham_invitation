"use client";

import { useCallback, useMemo, useState } from "react";
import { RitualNavigation } from "@/components/rituals/RitualNavigation";
import { RitualSectionHeading } from "@/components/rituals/RitualSectionHeading";
import { RitualStoryScene } from "@/components/rituals/RitualStoryScene";
import { RitualTransition } from "@/components/rituals/RitualTransition";
import { CinematicSection } from "@/components/sections/CinematicSection";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { SafeAreaContainer } from "@/components/shared/SafeAreaContainer";
import { FadeIn } from "@/components/animation/FadeIn";
import {
  enabledRituals,
  weddingRitualsConfig,
} from "@/config/wedding-rituals";

export function WeddingTraditions() {
  const rituals = useMemo(() => enabledRituals(), []);
  const [activeId, setActiveId] = useState(rituals[0]?.id ?? "");

  const onSelect = useCallback((id: string) => {
    setActiveId(id);
    document
      .getElementById(`ritual-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <>
      <CinematicSection
        id={weddingRitualsConfig.sectionId}
        theme="champagne"
        minHeight="comfortable"
        ariaLabel="Telugu wedding traditions and sacred rituals"
        className="rituals-shell"
      >
        <div className="rituals-ambiance" aria-hidden />
        <div className="rituals-stage-frame relative mx-auto">
          <SafeAreaContainer className="rituals-content relative z-[1] flex flex-col px-5 pb-16 pt-10">
            <RitualSectionHeading />

            <RitualNavigation
              rituals={rituals}
              activeId={activeId}
              onSelect={onSelect}
            />

            <div className="mt-8 space-y-4">
              {rituals.map((ritual, index) => (
                <div key={ritual.id}>
                  <RitualStoryScene
                    ritual={ritual}
                    index={index}
                    total={rituals.length}
                  />
                  {index < rituals.length - 1 ? (
                    <FadeIn>
                      <GoldDivider
                        variant="lotus"
                        tone="gold"
                        className="mx-auto my-6 opacity-75"
                      />
                    </FadeIn>
                  ) : null}
                </div>
              ))}
            </div>

            <RitualTransition />
          </SafeAreaContainer>
        </div>
      </CinematicSection>
    </>
  );
}
