"use client";

import { useMemo, useState } from "react";
import { DevStudioNav } from "@/components/dev/DevStudioNav";
import { FadeIn } from "@/components/animation/FadeIn";
import { GentleFloat } from "@/components/animation/GentleFloat";
import { RevealText } from "@/components/animation/RevealText";
import { StaggerGroup } from "@/components/animation/StaggerGroup";
import { CinematicSection } from "@/components/sections/CinematicSection";
import { DecorativeLayer } from "@/components/shared/DecorativeLayer";
import { ElegantButton } from "@/components/shared/ElegantButton";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { SceneBackground } from "@/components/shared/SceneBackground";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TeluguText } from "@/components/shared/TeluguText";
import { WeddingMonogram } from "@/components/shared/WeddingMonogram";

const palette = [
  ["Royal Kumkum", "#651E2C", "--color-royal-kumkum"],
  ["Deep Burgundy", "#3B101C", "--color-deep-burgundy"],
  ["Antique Gold", "#C3A064", "--color-antique-gold"],
  ["Silk Ivory", "#F5EBD6", "--color-silk-ivory"],
  ["Champagne", "#E8D6B5", "--color-champagne"],
  ["Rosewood", "#492718", "--color-rosewood"],
  ["Mango Green", "#34452C", "--color-mango-green"],
  ["Royal Plum", "#24141F", "--color-royal-plum"],
  ["Soft Ivory", "#FCF7EE", "--color-soft-ivory"],
  ["Dark Gold", "#96713C", "--color-dark-gold"],
  ["Muted Brown", "#795C3C", "--color-muted-brown"],
  ["Warm Sand", "#D7C2A1", "--color-warm-sand"],
  ["Deep Charcoal", "#211817", "--color-deep-charcoal"],
  ["Pale Gold", "#E6D1A3", "--color-pale-gold"],
] as const;

const previewWidths = [320, 375, 390, 430, 768, 1024] as const;

function contrastHint(hex: string): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance > 0.62 ? "Prefer dark text" : "Prefer light text";
}

export function DesignStudio() {
  const [width, setWidth] = useState<(typeof previewWidths)[number] | "full">(390);
  const [animKey, setAnimKey] = useState(0);

  const frameStyle = useMemo(
    () =>
      width === "full"
        ? { width: "100%" }
        : { width: `${width}px`, maxWidth: "100%" },
    [width],
  );

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <DevStudioNav current="design" />
        <header className="mb-10">
          <p className="type-eyebrow text-[var(--text-accent-gold)]">Development only</p>
          <h1 className="type-hero mt-2">Wedding Design Studio</h1>
          <p className="type-romantic mt-3 max-w-2xl text-[var(--text-secondary)]">
            Goutham & Madhuri — Visual Foundation
          </p>
        </header>

        {/* Colors */}
        <section className="mb-14">
          <h2 className="type-section mb-4">Color palette</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {palette.map(([name, hex]) => (
              <article
                key={hex}
                className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-decorative)] bg-white/50"
              >
                <div className="h-20" style={{ background: hex }} />
                <div className="space-y-1 px-3 py-3 text-xs">
                  <p className="font-semibold">{name}</p>
                  <p className="text-[var(--text-muted)]">{hex}</p>
                  <p className="text-[var(--text-muted)]">{contrastHint(hex)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section className="mb-14">
          <h2 className="type-section mb-6">Typography gallery</h2>
          <div className="space-y-6 rounded-[var(--radius-lg)] border border-[var(--border-decorative)] bg-[var(--color-soft-ivory)] p-6">
            <p className="type-couple text-[var(--color-royal-kumkum)]">
              Goutham & Madhuri
            </p>
            <TeluguText variant="heading">శుభ వివాహం</TeluguText>
            <TeluguText variant="devotional">శ్రీ గణేశాయ నమః</TeluguText>
            <p className="type-date-numeral text-[var(--color-rosewood)]">04</p>
            <p className="type-calendar-label">December 2026</p>
            <p className="type-romantic">Blessed by tradition.</p>
            <p className="type-romantic">United in love.</p>
            <p className="type-editorial">Two hearts. One sacred journey.</p>
            <p className="type-eyebrow">With the blessings of our families</p>
            <p className="type-body max-w-xl">
              Editorial body uses Libre Baskerville for calm reading on silk ivory stationery.
            </p>
            <p className="type-caption">Caption / microcopy sample</p>
            <p className="type-button">Button label sample</p>
            <p className="type-form-label">Form label sample</p>
          </div>
        </section>

        {/* Monogram */}
        <section className="mb-14">
          <h2 className="type-section mb-4">GM monogram</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                ["Ivory", "bg-ivory", "kumkum"],
                ["Burgundy", "bg-burgundy", "ivory"],
                ["Rosewood", "bg-rosewood", "gold"],
                ["Dark plum", "bg-plum", "gold"],
              ] as const
            ).map(([label, bg, tone]) => (
              <div
                key={label}
                className={`flex flex-col items-center gap-3 rounded-[var(--radius-lg)] p-6 ${bg}`}
              >
                <WeddingMonogram tone={tone} size={88} />
                <p className="type-caption text-[var(--text-on-dark)] mix-blend-difference">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Ornaments */}
        <section className="mb-14">
          <h2 className="type-section mb-4">Ornaments</h2>
          <div className="grid gap-6 rounded-[var(--radius-lg)] border border-[var(--border-decorative)] bg-white/40 p-6 sm:grid-cols-2">
            <div className="space-y-4 text-center">
              <p className="type-eyebrow">SVG dividers</p>
              <GoldDivider variant="diamond" />
              <GoldDivider variant="lotus" />
              <GoldDivider variant="floral" />
              <GoldDivider variant="line" />
            </div>
            <div className="relative min-h-48 overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-soft-ivory)]">
              <DecorativeLayer
                assetId="dateReveal.floralCorners"
                anchor="top-left"
                width="55%"
                layer="floralGarlands"
              />
              <DecorativeLayer
                assetId="venue.jasmineCorner"
                anchor="bottom-right"
                width="50%"
                layer="floralGarlands"
              />
              <p className="absolute inset-0 flex items-center justify-center type-caption">
                Floral corners from registry
              </p>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="mb-14">
          <h2 className="type-section mb-4">Action buttons</h2>
          <div className="flex flex-wrap items-center gap-3">
            <ElegantButton variant="burgundy">Open the invitation</ElegantButton>
            <ElegantButton variant="ivory">Save the date</ElegantButton>
            <ElegantButton variant="gold-outline">Get directions</ElegantButton>
            <ElegantButton variant="text">Continue</ElegantButton>
            <ElegantButton variant="burgundy" disabled>
              Disabled
            </ElegantButton>
            <ElegantButton variant="burgundy" loading>
              Loading
            </ElegantButton>
          </div>
        </section>

        {/* Responsive preview controls */}
        <section className="mb-6">
          <h2 className="type-section mb-3">Responsive preview</h2>
          <div className="mb-4 flex flex-wrap gap-2">
            {previewWidths.map((w) => (
              <button
                key={w}
                type="button"
                className={`rounded-md px-3 py-1.5 text-xs ${
                  width === w
                    ? "bg-kumkum text-ivory"
                    : "border border-gold/55 text-rosewood"
                }`}
                onClick={() => setWidth(w)}
              >
                {w}px
              </button>
            ))}
            <button
              type="button"
              className={`rounded-md px-3 py-1.5 text-xs ${
                width === "full"
                  ? "bg-kumkum text-ivory"
                  : "border border-gold/55 text-rosewood"
              }`}
              onClick={() => setWidth("full")}
            >
              Desktop
            </button>
          </div>
        </section>

        {/* Scene previews */}
        <section className="mb-14">
          <h2 className="type-section mb-4">Scene composition previews</h2>
          <div className="mx-auto overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-decorative)] bg-[var(--color-rosewood)]/10 p-3">
            <div className="mx-auto space-y-6" style={frameStyle}>
              {/* Preview 1 */}
              <CinematicSection theme="light" minHeight="comfortable" className="rounded-[var(--radius-md)]">
                <SceneBackground
                  assetId="blessings.background"
                  preferredWidth={typeof width === "number" ? width : 1080}
                  overlay="light"
                />
                <div className="relative z-[20] flex min-h-[70dvh] flex-col items-center justify-center px-6 py-12 text-center">
                  <SectionHeading
                    eyebrow="Ivory ceremonial"
                    heading="Temple light & quiet blessing"
                    italicAccent="Warm architecture without added lamps."
                  />
                </div>
              </CinematicSection>

              {/* Preview 2 */}
              <CinematicSection theme="champagne" minHeight="comfortable" className="rounded-[var(--radius-md)]">
                <SceneBackground
                  assetId="dateReveal.background"
                  preferredWidth={typeof width === "number" ? width : 1080}
                  overlay="light"
                />
                <div className="relative z-[20] flex min-h-[70dvh] flex-col items-center justify-center px-6 py-12 text-center">
                  <p className="type-eyebrow">Sunlit courtyard</p>
                  <p className="type-hero mt-3">Forever promised.</p>
                  <p className="type-romantic mt-3">Space reserved for the date reveal.</p>
                  <GoldDivider className="mt-5" />
                </div>
              </CinematicSection>

              {/* Preview 3 */}
              <CinematicSection theme="dark" minHeight="comfortable" className="rounded-[var(--radius-md)]">
                <SceneBackground
                  assetId="sacred.background"
                  preferredWidth={typeof width === "number" ? width : 1080}
                  overlay="dark"
                />
                <div className="relative z-[20] flex min-h-[70dvh] flex-col items-center justify-center gap-4 px-6 py-12 text-center">
                  <WeddingMonogram tone="gold" size={84} />
                  <p className="type-couple text-[var(--color-pale-gold)]">Goutham & Madhuri</p>
                  <GoldDivider tone="ivory" />
                  <p className="type-romantic">A sacred beginning.</p>
                </div>
              </CinematicSection>

              {/* Preview 4 */}
              <CinematicSection theme="finale" minHeight="comfortable" className="rounded-[var(--radius-md)]">
                <SceneBackground
                  assetId="finale.background"
                  preferredWidth={typeof width === "number" ? width : 1080}
                  overlay="dark"
                  vignette
                />
                <div className="relative z-[20] flex min-h-[70dvh] flex-col items-center justify-center px-6 py-12 text-center">
                  <p className="type-hero text-[var(--color-silk-ivory)]">Thank you</p>
                  <p className="type-romantic mt-3 text-[var(--text-on-dark-muted)]">
                    Our story becomes more beautiful with your presence.
                  </p>
                  <p className="type-caption mt-8 text-[var(--text-on-dark-muted)]">
                    Couple photograph space reserved — no fabricated portraits.
                  </p>
                </div>
              </CinematicSection>
            </div>
          </div>
        </section>

        {/* Animation gallery */}
        <section className="mb-10">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="type-section">Animation gallery</h2>
            <ElegantButton variant="gold-outline" onClick={() => setAnimKey((k) => k + 1)}>
              Replay
            </ElegantButton>
          </div>
          <div key={animKey} className="space-y-6 rounded-[var(--radius-lg)] border border-[var(--border-decorative)] bg-[var(--color-soft-ivory)] p-6">
            <FadeIn>
              <p className="type-editorial">Fade-in atmosphere</p>
            </FadeIn>
            <RevealText>
              <p className="type-couple text-[var(--color-royal-kumkum)]">Reveal text</p>
            </RevealText>
            <StaggerGroup className="space-y-2">
              {[
                <p key="1" className="type-body">Staggered line one</p>,
                <p key="2" className="type-body">Staggered line two</p>,
                <p key="3" className="type-body">Staggered line three</p>,
              ]}
            </StaggerGroup>
            <GentleFloat className="inline-block">
              <WeddingMonogram size={64} tone="gold" />
            </GentleFloat>
            <p className="type-caption text-[var(--text-muted)]">
              Reduced-motion users receive instantaneous, non-floating variants.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
