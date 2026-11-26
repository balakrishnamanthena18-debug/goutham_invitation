"use client";

import { useCallback, useMemo, useState } from "react";
import { RitualNavigation } from "@/components/rituals/RitualNavigation";
import { RitualSectionHeading } from "@/components/rituals/RitualSectionHeading";
import { RitualStoryScene } from "@/components/rituals/RitualStoryScene";
import { RitualTransition } from "@/components/rituals/RitualTransition";
import { CinematicSection } from "@/components/sections/CinematicSection";
import { SafeAreaContainer } from "@/components/shared/SafeAreaContainer";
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
    <CinematicSection
      id={weddingRitualsConfig.sectionId}
      theme="champagne"
      minHeight="comfortable"
      ariaLabel="Telugu wedding traditions and sacred rituals"
      className="rituals-shell"
    >
      <div className="rituals-ambiance" aria-hidden />
      <div className="rituals-stage-frame relative mx-auto">
        <SafeAreaContainer className="rituals-content relative z-[1] flex flex-col px-5 pb-14 pt-9">
          <RitualSectionHeading />

          <div className="mt-5">
            <RitualNavigation
              rituals={rituals}
              activeId={activeId}
              onSelect={onSelect}
            />
          </div>

          <div className="mt-6 space-y-8">
            {rituals.map((ritual, index) => (
              <RitualStoryScene
                key={ritual.id}
                ritual={ritual}
                index={index}
                total={rituals.length}
              />
            ))}
          </div>

          <RitualTransition />
        </SafeAreaContainer>
      </div>
    </CinematicSection>
  );
}
