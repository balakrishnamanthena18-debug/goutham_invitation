"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { CouplePortrait } from "@/components/family/CouplePortrait";
import { FamilyDetailsBlock } from "@/components/family/FamilyDetails";
import { OrnamentalPortraitFrame } from "@/components/family/OrnamentalPortraitFrame";
import { TeluguText } from "@/components/shared/TeluguText";
import { useFamilyPerson } from "@/components/family/FamilyDataContext";
import { familyConfig } from "@/config/family";
import { displayName } from "@/lib/family";

export function GroomIntroduction({
  forceMonogram = false,
}: {
  forceMonogram?: boolean;
}) {
  const person = useFamilyPerson("groom");
  const name = displayName(person);
  const { copy, assets } = familyConfig;

  return (
    <article className="mx-auto w-full max-w-md text-center" aria-labelledby="groom-name">
      <FadeIn>
        <p className="type-eyebrow tracking-[0.28em] text-[var(--color-dark-gold)]">
          {copy.groomLabel}
        </p>
        <TeluguText
          as="p"
          variant="body"
          className="mt-1 text-[var(--color-rosewood)]"
        >
          {copy.groomLabelTe}
        </TeluguText>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="mt-5">
          <OrnamentalPortraitFrame frameAssetId={assets.groomFrame}>
            <CouplePortrait side="groom" forceMonogram={forceMonogram} />
          </OrnamentalPortraitFrame>
        </div>
      </FadeIn>

      <FadeIn delay={0.18}>
        <h3
          id="groom-name"
          className="mt-5 text-[clamp(2.6rem,11vw,3.6rem)] leading-[1.12] text-[var(--color-royal-kumkum)]"
          style={{ fontFamily: "var(--font-script)" }}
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
        <FamilyDetailsBlock side="groom" />
      </FadeIn>
    </article>
  );
}
