"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { TeluguText } from "@/components/shared/TeluguText";
import { weddingConfig } from "@/config/wedding";
import { weddingVenueConfig } from "@/config/wedding-venue";
import { venueAddressLines } from "@/lib/venue";

export function VenueAddress() {
  const v = weddingConfig.venue;
  const lines = venueAddressLines();
  const teLines = v.addressTe
    ?.split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <FadeIn delay={0.08}>
      <div className="mx-auto mt-8 max-w-md px-2 text-center">
        {v.headingTe ? (
          <TeluguText
            as="h3"
            variant="heading"
            className="text-[clamp(1.35rem,5vw,1.75rem)] text-[var(--color-royal-kumkum)]"
          >
            {v.headingTe}
          </TeluguText>
        ) : null}

        {v.name ? (
          <p
            className="mt-3 text-[clamp(1.45rem,5vw,1.85rem)] text-[var(--color-royal-kumkum)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {v.name}
          </p>
        ) : null}

        <div className="mt-2 space-y-0.5">
          {lines.slice(1).map((line) => (
            <p
              key={line}
              className="type-editorial text-[var(--color-rosewood)]"
            >
              {line}
            </p>
          ))}
        </div>

        {teLines?.length ? (
          <div className="mt-4 space-y-0.5" lang="te">
            {teLines.map((line) => (
              <p
                key={line}
                className="text-[0.9rem] leading-relaxed text-[var(--color-rosewood)]"
                style={{ fontFamily: "var(--font-telugu)" }}
              >
                {line}
              </p>
            ))}
          </div>
        ) : null}

        <p className="type-caption mx-auto mt-4 max-w-[22rem] leading-relaxed text-[var(--color-muted-brown)]">
          {weddingVenueConfig.copy.pinDisclaimer}
        </p>
      </div>
    </FadeIn>
  );
}
