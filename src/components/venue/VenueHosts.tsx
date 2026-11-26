"use client";

import { FadeIn } from "@/components/animation/FadeIn";
import { TeluguText } from "@/components/shared/TeluguText";
import { weddingConfig } from "@/config/wedding";
import { weddingVenueConfig } from "@/config/wedding-venue";

export function VenueHosts() {
  const hosts = weddingConfig.hosts;
  if (!hosts) return null;
  const { copy } = weddingVenueConfig;

  return (
    <FadeIn delay={0.12}>
      <div className="mx-auto mt-10 max-w-sm px-2 text-center">
        <p className="type-caption tracking-[0.18em] text-[var(--color-muted-brown)]">
          {copy.hostsLabel}
        </p>
        <TeluguText
          as="p"
          variant="body"
          className="mt-1 text-[0.85rem] text-[var(--color-rosewood)]"
        >
          {hosts.invitedByLabelTe}
        </TeluguText>
        <p
          className="mt-2 text-[clamp(0.95rem,3.4vw,1.1rem)] leading-snug text-[var(--color-rosewood)]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {hosts.invitedByEn}
        </p>
        {hosts.invitedByTe ? (
          <TeluguText
            as="p"
            variant="body"
            className="mt-1 text-[0.9rem] text-[var(--color-rosewood)]"
          >
            {hosts.invitedByTe}
          </TeluguText>
        ) : null}

        <p className="type-caption mt-6 tracking-[0.18em] text-[var(--color-muted-brown)]">
          {copy.complimentsLabel}
        </p>
        <p
          className="mt-2 text-[clamp(0.95rem,3.4vw,1.1rem)] text-[var(--color-rosewood)]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {hosts.complimentsEn}
        </p>
        {hosts.complimentsTe ? (
          <TeluguText
            as="p"
            variant="body"
            className="mt-1 text-[0.9rem] text-[var(--color-rosewood)]"
          >
            {hosts.complimentsTe}
          </TeluguText>
        ) : null}
      </div>
    </FadeIn>
  );
}
