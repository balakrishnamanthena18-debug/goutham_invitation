"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { sacredBeginningConfig } from "@/config/sacred-beginning";

export function SacredBlessingMessage() {
  const { copy } = sacredBeginningConfig;

  return (
    <div className="mx-auto max-w-md px-2 text-center">
      <FadeIn delay={0.06}>
        <div className="sacred-inscription sacred-inscription--footer">
          <p
            className="text-[clamp(0.98rem,3.4vw,1.15rem)] leading-relaxed"
            style={{ fontFamily: "var(--font-display)", color: "#3d261c", fontWeight: 500 }}
          >
            With divine blessings, we begin our sacred journey.
          </p>
          {copy.showTraditionsNavigation ? (
            <a
              href={`#${sacredBeginningConfig.traditionsBoundaryId}`}
              className="ritual-cue-link mt-3 inline-block"
            >
              <span
                className="type-caption tracking-[0.16em]"
                style={{ color: "#6b4a1e", fontWeight: 600 }}
              >
                {copy.traditionsCueEn}
              </span>
            </a>
          ) : null}
        </div>
      </FadeIn>
    </div>
  );
}
