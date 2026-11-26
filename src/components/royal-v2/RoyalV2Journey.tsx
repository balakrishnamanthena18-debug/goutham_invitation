"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { RevealText } from "@/components/animation/RevealText";
import { StaggerGroup } from "@/components/animation/StaggerGroup";
import { CoupleRevealTitles } from "@/components/royal-v2/CoupleRevealTitles";
import { RoyalSceneShell } from "@/components/royal-v2/RoyalSceneShell";
import { RoyalLine, RoyalStack } from "@/components/royal-v2/RoyalText";
import { VenueActions } from "@/components/venue/VenueActions";
import { royalV2Config } from "@/config/royal-v2";
import { weddingRitualsConfig } from "@/config/wedding-rituals";

const { sectionIds: id, assets, copy } = royalV2Config;

/**
 * Stage B repair — Illustrated V2C cinematic chapters.
 * Doors / entrance / audio remain in GrandEntrance.
 * Plates stay still artworks; motion via overlay layers + camera + type choreography.
 */
export function RoyalV2Journey({
  onReplayEntrance,
}: {
  onReplayEntrance?: () => void;
}) {
  return (
    <div className="royal-v2-journey" data-cinematic="illustrated-v2c">
      {/* 01 Sacred — no couple names */}
      <RoyalSceneShell
        id={id.sacred}
        ariaLabel="Sacred blessings with Lord Ganesha"
        imageSrc={assets.sacred}
        imageAlt="Hand-painted Lord Ganesha in a warm ivory temple sanctum"
        tone="dark"
        motionPreset="devotional"
      >
        <RoyalStack className="royal-stack--split">
          <div className="royal-stack__top">
            <RevealText>
              <RoyalLine variant="telugu" as="h2">
                {copy.sacred.invocationTe}
              </RoyalLine>
            </RevealText>
          </div>
          <div className="royal-stack__bottom">
            <RevealText delay={0.15}>
              <RoyalLine variant="caption">{copy.sacred.blessingEn}</RoyalLine>
            </RevealText>
            {onReplayEntrance ? (
              <button
                type="button"
                className="royal-replay"
                onClick={onReplayEntrance}
              >
                Replay entrance
              </button>
            ) : null}
          </div>
        </RoyalStack>
      </RoyalSceneShell>

      {/* 02a Family hosts + groom */}
      <RoyalSceneShell
        id={id.familyHosts}
        ariaLabel="Family invitation — hosts and groom"
        imageSrc={assets.family}
        imageAlt="Illustrated ivory and gold Telugu family invitation architecture"
        tone="light"
        motionPreset="invitation"
      >
        <RoyalStack className="royal-stack--family royal-stack--illustrated-panel">
          <StaggerGroup>
            {[
              <div key="a">
                <RoyalLine variant="eyebrow">{copy.familyHosts.ancestralEn}</RoyalLine>
                <RoyalLine variant="eyebrow">{copy.familyHosts.eyebrow}</RoyalLine>
              </div>,
              <div key="b">
                <RoyalLine variant="title" as="h2">
                  {copy.familyHosts.hostsLine}
                </RoyalLine>
                <RoyalLine variant="body">{copy.familyHosts.inviteLead}</RoyalLine>
              </div>,
              <div key="c">
                <RoyalLine variant="caption">{copy.familyHosts.groomLead}</RoyalLine>
                <RoyalLine variant="hero" as="h3">
                  {copy.familyHosts.groomName}
                </RoyalLine>
                <RoyalLine variant="telugu">{copy.familyHosts.groomTe}</RoyalLine>
              </div>,
            ]}
          </StaggerGroup>
        </RoyalStack>
      </RoyalSceneShell>

      {/* 02b Family bride */}
      <RoyalSceneShell
        id={id.familyBride}
        ariaLabel="Family invitation — bride and parents"
        imageSrc={assets.family}
        imageAlt="Illustrated ivory and gold Telugu family invitation architecture"
        tone="light"
        motionPreset="invitation"
      >
        <RoyalStack className="royal-stack--family royal-stack--illustrated-panel">
          <StaggerGroup>
            {[
              <div key="a">
                <RoyalLine variant="caption">{copy.familyBride.with}</RoyalLine>
                <RoyalLine variant="hero" as="h2">
                  {copy.familyBride.brideName}
                </RoyalLine>
                <RoyalLine variant="telugu">{copy.familyBride.brideTe}</RoyalLine>
              </div>,
              <div key="b">
                <RoyalLine variant="caption">{copy.familyBride.relation}</RoyalLine>
                <RoyalLine variant="title">{copy.familyBride.brideParents}</RoyalLine>
                <RoyalLine variant="body">{copy.familyBride.place}</RoyalLine>
              </div>,
              <div key="c">
                <RoyalLine variant="body">{copy.familyBride.solicit}</RoyalLine>
              </div>,
            ]}
          </StaggerGroup>
        </RoyalStack>
      </RoyalSceneShell>

      {/* 03 Couple Reveal — left-composition stacked hierarchy; no Telugu strip */}
      <RoyalSceneShell
        id={id.couple}
        ariaLabel="Couple reveal — Goutham and Madhuri"
        imageSrc={assets.couple}
        imageAlt="Illustrated traditional Telugu bride and groom in a wedding mandap"
        tone="light"
        motionPreset="romantic"
        layers={{ garland: true, petals: true, flames: true, atmosphere: true }}
      >
        <CoupleRevealTitles groom={copy.couple.groom} bride={copy.couple.bride} />
      </RoyalSceneShell>

      {/* 04 Jeelakarra */}
      <RoyalSceneShell
        id={id.jeelakarra}
        ariaLabel="Jeelakarra Bellam ritual"
        imageSrc={assets.jeelakarra}
        imageAlt="Illustrated Jeelakarra Bellam with cumin and jaggery tray"
        tone="light"
        motionPreset="ritual"
      >
        <RitualCaption
          title={copy.jeelakarra.title}
          te={copy.jeelakarra.titleTe}
          caption={copy.jeelakarra.caption}
        />
      </RoyalSceneShell>

      {/* 05 Mangalyadharana — no oversized floating Mangalyam overlay */}
      <RoyalSceneShell
        id={id.mangalyadharana}
        ariaLabel="Mangalyadharana ceremony"
        imageSrc={assets.mangalyadharana}
        imageAlt="Illustrated Mangalyadharana — groom tying the sacred Mangalyam"
        tone="dark"
        motionPreset="ritual"
        layers={{ petals: true, atmosphere: true, flames: true }}
      >
        <RitualCaption
          title={copy.mangalyadharana.title}
          te={copy.mangalyadharana.titleTe}
          caption={copy.mangalyadharana.caption}
          dark
        />
      </RoyalSceneShell>

      {/* 06 Talambralu — strongest particle motion */}
      <RoyalSceneShell
        id={id.talambralu}
        ariaLabel="Talambralu ceremony"
        imageSrc={assets.talambralu}
        imageAlt="Illustrated Talambralu — couple showering turmeric rice"
        tone="light"
        motionPreset="celebration"
      >
        <RitualCaption
          title={copy.talambralu.title}
          te={copy.talambralu.titleTe}
          caption={copy.talambralu.caption}
        />
      </RoyalSceneShell>

      {/* 07 Homam */}
      <RoyalSceneShell
        id={id.homam}
        ariaLabel="Homam sacred fire"
        imageSrc={assets.homam}
        imageAlt="Illustrated Homam — couple offering into the sacred fire"
        tone="fire"
        motionPreset="fire"
      >
        <RitualCaption
          title={copy.homam.title}
          te={copy.homam.titleTe}
          caption={copy.homam.caption}
          dark
        />
      </RoyalSceneShell>

      {/* 08 Saptapadi */}
      <RoyalSceneShell
        id={id.saptapadi}
        ariaLabel="Saptapadi seven sacred steps"
        imageSrc={assets.saptapadi}
        imageAlt="Illustrated Saptapadi — couple walking the sacred steps beside the fire"
        tone="fire"
        motionPreset="steps"
      >
        <RitualCaption
          title={copy.saptapadi.title}
          te={copy.saptapadi.titleTe}
          caption={copy.saptapadi.caption}
          dark
        />
        <ol className="royal-saptapadi-steps" aria-label="Seven sacred steps">
          {weddingRitualsConfig.saptapadiSteps.map((step, i) => (
            <li key={step.id}>
              <span>{i + 1}</span> {step.label}
            </li>
          ))}
        </ol>
      </RoyalSceneShell>

      {/* 09 Date / Muhurtham */}
      <RoyalSceneShell
        id={id.date}
        ariaLabel="Wedding date and Sumuhurtham"
        imageSrc={assets.date}
        imageAlt="Illustrated ivory temple arch for wedding date and muhurtham"
        tone="light"
        motionPreset="architecture"
      >
        <RoyalStack className="royal-stack--date royal-stack--illustrated-panel">
          <StaggerGroup>
            {[
              <RoyalLine key="w" variant="eyebrow">
                {copy.date.weekday}
              </RoyalLine>,
              <RoyalLine key="d" variant="hero" as="h2">
                {copy.date.display}
              </RoyalLine>,
              <RoyalLine key="s" variant="caption">
                {copy.date.sumuhurtham}
              </RoyalLine>,
              <RoyalLine key="t" variant="title">
                {copy.date.time}
              </RoyalLine>,
              <RoyalLine key="l" variant="body">
                {copy.date.lagnam}
              </RoyalLine>,
              <RoyalLine key="h" variant="telugu">
                {copy.date.hasthaTe}
              </RoyalLine>,
            ]}
          </StaggerGroup>
        </RoyalStack>
      </RoyalSceneShell>

      {/* 10 Finale / Venue */}
      <RoyalSceneShell
        id={id.finale}
        ariaLabel="Wedding venue and invitation closing"
        imageSrc={assets.finale}
        imageAlt="Illustrated couple walking toward temple gopurams at golden hour"
        tone="dark"
        motionPreset="finale"
        className="royal-finale"
      >
        <RoyalStack className="royal-stack--finale">
          <FadeIn>
            <RoyalLine variant="caption">{copy.finale.names}</RoyalLine>
            <RoyalLine variant="venue" as="h2">
              {copy.finale.venueName}
            </RoyalLine>
            <RoyalLine variant="body">{copy.finale.landmark}</RoyalLine>
            <RoyalLine variant="body">{copy.finale.locality}</RoyalLine>
          </FadeIn>
          <div className="royal-finale__actions">
            <VenueActions />
          </div>
          <FadeIn delay={0.12}>
            <RoyalLine variant="eyebrow">{copy.finale.invitedByLabel}</RoyalLine>
            <RoyalLine variant="caption">{copy.finale.invitedBy}</RoyalLine>
            <RoyalLine variant="body">{copy.finale.lunch}</RoyalLine>
          </FadeIn>
        </RoyalStack>
      </RoyalSceneShell>
    </div>
  );
}

function RitualCaption({
  title,
  te,
  caption,
  dark = false,
}: {
  title: string;
  te: string;
  caption: string;
  dark?: boolean;
}) {
  return (
    <RoyalStack
      className={`royal-stack--ritual${dark ? " royal-stack--on-dark" : ""}`}
    >
      <StaggerGroup>
        {[
          <RoyalLine key="t" variant="title" as="h2">
            {title}
          </RoyalLine>,
          <RoyalLine key="te" variant="telugu">
            {te}
          </RoyalLine>,
          <RoyalLine key="c" variant="caption">
            {caption}
          </RoyalLine>,
        ]}
      </StaggerGroup>
    </RoyalStack>
  );
}
