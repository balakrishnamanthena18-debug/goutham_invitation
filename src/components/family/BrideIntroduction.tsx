"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { CouplePortrait } from "@/components/family/CouplePortrait";
import { FamilyDetailsBlock } from "@/components/family/FamilyDetails";
import { OrnamentalPortraitFrame } from "@/components/family/OrnamentalPortraitFrame";
import { TeluguText } from "@/components/shared/TeluguText";
import { useFamilyPerson } from "@/components/family/FamilyDataContext";
import { familyConfig } from "@/config/family";
import { displayName } from "@/lib/family";

export function BrideIntroduction({
  forceMonogram = false,
}: {
  forceMonogram?: boolean;
}) {
  const person = useFamilyPerson("bride");
  const name = displayName(person);
  const { assets } = familyConfig;

  return (
    <article className="mx-auto w-full max-w-md text-center" aria-labelledby="bride-name">
      <FadeIn>
        <div className="mt-1">
          <OrnamentalPortraitFrame frameAssetId={assets.brideFrame} tone="lotus">
            <CouplePortrait side="bride" forceMonogram={forceMonogram} />
          </OrnamentalPortraitFrame>
        </div>
      </FadeIn>

      <FadeIn delay={0.18}>
        <div className="family-name-block">
          <h3
            id="bride-name"
            className="text-[clamp(2.2rem,9vw,2.85rem)] leading-[1.08] text-[var(--color-royal-kumkum)]"
            style={{ fontFamily: "var(--font-script)", color: "#591c26" }}
          >
            {name}
          </h3>
          {person.teluguName?.trim() ? (
            <TeluguText
              as="p"
              variant="body"
              className="mt-0.5 text-[var(--color-rosewood)]"
            >
              {person.teluguName.trim()}
            </TeluguText>
          ) : null}
        </div>
      </FadeIn>

      <FadeIn delay={0.24}>
        <FamilyDetailsBlock side="bride" />
      </FadeIn>
    </article>
  );
}
