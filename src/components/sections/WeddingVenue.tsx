"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { CinematicSection } from "@/components/sections/CinematicSection";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { SafeAreaContainer } from "@/components/shared/SafeAreaContainer";
import { SceneBackground } from "@/components/shared/SceneBackground";
import { VenueActions } from "@/components/venue/VenueActions";
import { VenueAddress } from "@/components/venue/VenueAddress";
import { VenueHeading } from "@/components/venue/VenueHeading";
import { VenueHosts } from "@/components/venue/VenueHosts";
import { VenueLunch } from "@/components/venue/VenueLunch";
import { VenueMuhurtham } from "@/components/venue/VenueMuhurtham";
import { weddingVenueConfig } from "@/config/wedding-venue";

export function WeddingVenue() {
  const { sectionId, rsvpBoundaryId, assets, copy } = weddingVenueConfig;

  return (
    <>
      <CinematicSection
        id={sectionId}
        theme="champagne"
        minHeight="comfortable"
        ariaLabel="Wedding venue, Sumuhurtham and celebration details"
        className="venue-shell"
      >
        <div className="venue-ambiance" aria-hidden />
        <div className="venue-stage-frame relative mx-auto">
          <div className="pointer-events-none absolute inset-0 opacity-[0.22]" aria-hidden>
            <SceneBackground
              assetId={assets.background}
              preferredWidth={768}
              objectFit="cover"
              objectPosition="center center"
              overlay="none"
            />
            <div className="venue-stage-wash absolute inset-0" />
          </div>

          <SafeAreaContainer className="venue-content relative z-[1] flex flex-col px-5 pb-16 pt-10">
            <VenueHeading />
            <VenueMuhurtham />
            <VenueAddress />
            <VenueLunch />
            <VenueActions />

            <FadeIn>
              <GoldDivider
                variant="lotus"
                tone="gold"
                className="mx-auto mt-8 opacity-80"
              />
            </FadeIn>

            <VenueHosts />

            <p className="type-caption mx-auto mt-8 max-w-[20rem] text-center leading-relaxed text-[var(--color-muted-brown)]">
              {copy.atmosphereNote}
            </p>

            {!copy.showRsvpNavigation ? (
              <p className="type-caption mt-10 text-center tracking-[0.18em] text-[var(--color-muted-brown)] opacity-70">
                {copy.rsvpCueEn}
              </p>
            ) : null}
          </SafeAreaContainer>
        </div>
      </CinematicSection>

      <div id={rsvpBoundaryId} data-phase11-boundary="true" aria-hidden />
    </>
  );
}
