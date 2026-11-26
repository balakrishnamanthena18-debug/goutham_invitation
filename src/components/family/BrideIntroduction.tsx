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
        <h3
          id="bride-name"
          className="mt-4 text-[clamp(2.35rem,9.5vw,3rem)] leading-[1.1] text-[var(--color-royal-kumkum)]"
          style={{ fontFamily: "var(--font-script)", color: "#591c26" }}
        >
          {name}
        </h3>
        {person.teluguName?.trim() ? (
          <TeluguText
            as="p"
            variant="body"
            className="mt-1 text-[var(--color-rosewood)]"
          >
            {person.teluguName.trim()}
          </TeluguText>
        ) : null}
      </FadeIn>

      <FadeIn delay={0.24}>
        <FamilyDetailsBlock side="bride" />
      </FadeIn>
    </article>
  );
}
