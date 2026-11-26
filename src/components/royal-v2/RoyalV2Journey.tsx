"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { RoyalSceneShell } from "@/components/royal-v2/RoyalSceneShell";
import { RoyalLine, RoyalStack } from "@/components/royal-v2/RoyalText";
import { VenueActions } from "@/components/venue/VenueActions";
import { royalV2Config } from "@/config/royal-v2";
import { weddingRitualsConfig } from "@/config/wedding-rituals";

const { sectionIds: id, assets, copy } = royalV2Config;

/**
 * Stage B — post-door Illustrated V2C chapters (same journey shell as Royal Phase D).
 * Doors / entrance / audio remain in GrandEntrance.
 * Scene plates: illustrated-v2; copy stays website-layered (no baked-in image text).
 */
export function RoyalV2Journey({
  onReplayEntrance,
}: {
  onReplayEntrance?: () => void;
}) {
  return (
    <div className="royal-v2-journey">
      {/* 01 Sacred — no couple names */}
      <RoyalSceneShell
        id={id.sacred}
        ariaLabel="Sacred blessings with Lord Ganesha"
        imageSrc={assets.sacred}
        imageAlt="Hand-painted Lord Ganesha in a warm ivory temple sanctum"
        tone="dark"
        showFlames
        showPetals
      >
        <RoyalStack className="royal-stack--split">
          <div className="royal-stack__top">
            <FadeIn>
              <RoyalLine variant="telugu" as="h2">
                {copy.sacred.invocationTe}
              </RoyalLine>
            </FadeIn>
          </div>
          <div className="royal-stack__bottom">
            <FadeIn delay={0.12}>
              <RoyalLine variant="caption">{copy.sacred.blessingEn}</RoyalLine>
            </FadeIn>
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
      >
        <RoyalStack className="royal-stack--family royal-stack--illustrated-panel">
          <FadeIn>
            <RoyalLine variant="eyebrow">{copy.familyHosts.ancestralEn}</RoyalLine>
            <RoyalLine variant="eyebrow">{copy.familyHosts.eyebrow}</RoyalLine>
          </FadeIn>
          <FadeIn delay={0.08}>
            <RoyalLine variant="title" as="h2">
              {copy.familyHosts.hostsLine}
            </RoyalLine>
            <RoyalLine variant="body">{copy.familyHosts.inviteLead}</RoyalLine>
          </FadeIn>
          <FadeIn delay={0.14}>
            <RoyalLine variant="caption">{copy.familyHosts.groomLead}</RoyalLine>
            <RoyalLine variant="hero" as="h3">
              {copy.familyHosts.groomName}
            </RoyalLine>
            <RoyalLine variant="telugu">{copy.familyHosts.groomTe}</RoyalLine>
          </FadeIn>
        </RoyalStack>
      </RoyalSceneShell>

      {/* 02b Family bride */}
      <RoyalSceneShell
        id={id.familyBride}
        ariaLabel="Family invitation — bride and parents"
        imageSrc={assets.family}
        imageAlt="Illustrated ivory and gold Telugu family invitation architecture"
        tone="light"
      >
        <RoyalStack className="royal-stack--family royal-stack--illustrated-panel">
          <FadeIn>
            <RoyalLine variant="caption">{copy.familyBride.with}</RoyalLine>
            <RoyalLine variant="hero" as="h2">
              {copy.familyBride.brideName}
            </RoyalLine>
            <RoyalLine variant="telugu">{copy.familyBride.brideTe}</RoyalLine>
          </FadeIn>
          <FadeIn delay={0.1}>
            <RoyalLine variant="caption">{copy.familyBride.relation}</RoyalLine>
            <RoyalLine variant="title">{copy.familyBride.brideParents}</RoyalLine>
            <RoyalLine variant="body">{copy.familyBride.place}</RoyalLine>
          </FadeIn>
          <FadeIn delay={0.16}>
            <RoyalLine variant="body">{copy.familyBride.solicit}</RoyalLine>
          </FadeIn>
        </RoyalStack>
      </RoyalSceneShell>

      {/* 03 Couple Reveal — only large name reveal */}
      <RoyalSceneShell
        id={id.couple}
        ariaLabel="Couple reveal — Goutham and Madhuri"
        imageSrc={assets.couple}
        imageAlt="Illustrated traditional Telugu bride and groom in a wedding mandap"
        tone="light"
        showPetals
        showFlames
      >
        <RoyalStack className="royal-stack--couple">
          <FadeIn>
            <RoyalLine variant="hero" as="h1">
              {copy.couple.groom}
            </RoyalLine>
            <RoyalLine variant="caption">&</RoyalLine>
            <RoyalLine variant="hero" as="h1">
              {copy.couple.bride}
            </RoyalLine>
            <RoyalLine variant="telugu">{copy.couple.telugu}</RoyalLine>
          </FadeIn>
        </RoyalStack>
      </RoyalSceneShell>

      {/* 04 Jeelakarra — authentic cumin-jaggery ceremony plate */}
      <RoyalSceneShell
        id={id.jeelakarra}
        ariaLabel="Jeelakarra Bellam ritual"
        imageSrc={assets.jeelakarra}
        imageAlt="Illustrated Jeelakarra Bellam with cumin and jaggery tray"
        tone="light"
      >
        <RitualCaption
          title={copy.jeelakarra.title}
          te={copy.jeelakarra.titleTe}
          caption={copy.jeelakarra.caption}
        />
      </RoyalSceneShell>

      {/* 05 Mangalyadharana */}
      <RoyalSceneShell
        id={id.mangalyadharana}
        ariaLabel="Mangalyadharana ceremony"
        imageSrc={assets.mangalyadharana}
        imageAlt="Illustrated Mangalyadharana — groom tying the sacred Mangalyam"
        tone="dark"
      >
        <RitualCaption
          title={copy.mangalyadharana.title}
          te={copy.mangalyadharana.titleTe}
          caption={copy.mangalyadharana.caption}
          dark
        />
        <div className="royal-mangalyam">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assets.mangalyam}
            alt="Authentic traditional Telugu gold Mangalyam"
            className="royal-mangalyam__img"
            decoding="async"
            loading="lazy"
          />
        </div>
      </RoyalSceneShell>

      {/* 06 Talambralu */}
      <RoyalSceneShell
        id={id.talambralu}
        ariaLabel="Talambralu ceremony"
        imageSrc={assets.talambralu}
        imageAlt="Illustrated Talambralu — couple showering turmeric rice"
        tone="light"
        showPetals
      >
        <RitualCaption
          title={copy.talambralu.title}
          te={copy.talambralu.titleTe}
          caption={copy.talambralu.caption}
        />
      </RoyalSceneShell>

      {/* 07a Homam */}
      <RoyalSceneShell
        id={id.homam}
        ariaLabel="Homam sacred fire"
        imageSrc={assets.homam}
        imageAlt="Illustrated Homam — couple offering into the sacred fire"
        tone="fire"
        showFlames
      >
        <RitualCaption
          title={copy.homam.title}
          te={copy.homam.titleTe}
          caption={copy.homam.caption}
          dark
        />
      </RoyalSceneShell>

      {/* 07b Saptapadi — distinct steps beside fire */}
      <RoyalSceneShell
        id={id.saptapadi}
        ariaLabel="Saptapadi seven sacred steps"
        imageSrc={assets.saptapadi}
        imageAlt="Illustrated Saptapadi — couple walking the sacred steps beside the fire"
        tone="fire"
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

      {/* 08 Date / Muhurtham */}
      <RoyalSceneShell
        id={id.date}
        ariaLabel="Wedding date and Sumuhurtham"
        imageSrc={assets.date}
        imageAlt="Illustrated ivory temple arch for wedding date and muhurtham"
        tone="light"
      >
        <RoyalStack className="royal-stack--date royal-stack--illustrated-panel">
          <FadeIn>
            <RoyalLine variant="eyebrow">{copy.date.weekday}</RoyalLine>
            <RoyalLine variant="hero" as="h2">
              {copy.date.display}
            </RoyalLine>
            <RoyalLine variant="caption">{copy.date.sumuhurtham}</RoyalLine>
            <RoyalLine variant="title">{copy.date.time}</RoyalLine>
            <RoyalLine variant="body">{copy.date.lagnam}</RoyalLine>
            <RoyalLine variant="telugu">{copy.date.hasthaTe}</RoyalLine>
          </FadeIn>
        </RoyalStack>
      </RoyalSceneShell>

      {/* 09 Finale / Venue — directions + calendar preserved */}
      <RoyalSceneShell
        id={id.finale}
        ariaLabel="Wedding venue and invitation closing"
        imageSrc={assets.finale}
        imageAlt="Illustrated couple walking toward temple gopurams at golden hour"
        tone="dark"
        showFlames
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
    <RoyalStack className={`royal-stack--ritual${dark ? " royal-stack--on-dark" : ""}`}>
      <FadeIn>
        <RoyalLine variant="title" as="h2">
          {title}
        </RoyalLine>
        <RoyalLine variant="telugu">{te}</RoyalLine>
        <RoyalLine variant="caption">{caption}</RoyalLine>
      </FadeIn>
    </RoyalStack>
  );
}
