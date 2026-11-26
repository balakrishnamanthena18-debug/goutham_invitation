"use client";

import "@/styles/premium-heritage.css";
import { DevStudioNav } from "@/components/dev/DevStudioNav";
import { PremiumAuspiciousMomentPrototype } from "@/components/dev/premium/PremiumAuspiciousMomentPrototype";
import { PremiumBlessingsPrototype } from "@/components/dev/premium/PremiumBlessingsPrototype";
import { PremiumFamilyPrototype } from "@/components/dev/premium/PremiumFamilyPrototype";

/**
 * Development-only visual prototypes for the Cinematic Heritage redesign.
 * Does not replace production invitation sections.
 */
export function PremiumRedesignStudio() {
  return (
    <div className="premium-heritage min-h-dvh">
      <div
        className="bg-[var(--ph-ivory)] px-4 py-3 text-[var(--ph-sandalwood)]"
        style={{
          borderBottom:
            "1px solid color-mix(in srgb, var(--ph-gold) 30%, transparent)",
        }}
      >
        <DevStudioNav current="premium" />
        <h1
          className="mt-3 text-[1.35rem] font-semibold"
          style={{ fontFamily: "var(--font-display)", color: "var(--ph-kumkum)" }}
        >
          Premium Redesign Preview
        </h1>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed">
          Royal Telugu Wedding — Cinematic Heritage Edition. Three representative
          compositions for visual approval. Production invitation is unchanged.
        </p>
      </div>

      <div className="premium-heritage__shell">
        <div className="premium-heritage__studio-banner">
          <p>DEV ONLY · /dev/premium-redesign · not linked from the guest invitation</p>
          <p>Viewports to approve: 390×844 · 1440×900</p>
        </div>

        <div className="premium-heritage__stage">
          <PremiumBlessingsPrototype />
          <PremiumAuspiciousMomentPrototype />
          <PremiumFamilyPrototype />
        </div>

        <footer className="mx-auto max-w-xl px-5 py-10 text-center">
          <p className="ph-caption ph-caption--on-dark">
            Awaiting visual approval before applying this language to production chapters.
          </p>
        </footer>
      </div>
    </div>
  );
}
