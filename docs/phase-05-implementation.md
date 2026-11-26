# Phase 05 — Divine Ganesha Blessings (Implementation)

**Status:** Complete — awaiting approval before Phase 06  
**Date:** 2026-11-25

## Summary

The root invitation now continues from the cinematic temple entrance into `#divine-blessings`: an ivory mandap scene with Lord Ganesha, bilingual sacred invocation, couple-name reveal from `weddingConfig`, and Telugu wedding announcement. Temporary entrance welcome is disabled. Native document scrolling is restored after entrance completion.

## Architecture

| Piece | Path |
| --- | --- |
| Experience controller | `src/components/sections/InvitationExperience.tsx` |
| Section | `src/components/sections/DivineBlessings.tsx` |
| Scene / layers | `src/components/blessings/*` |
| Config | `src/config/blessings.ts` |
| Lifecycle events | `src/lib/blessings-events.ts` |
| Hydration-safe motion | `src/hooks/useSafeReducedMotion.ts` |
| Dev lab | `/dev/blessings-lab` → `BlessingsLab` |

Root `page.tsx` mounts `InvitationExperience` only (GrandEntrance → DivineBlessings → `#wedding-date` boundary).

## Assets selected

| Role | Registry ID | Source |
| --- | --- | --- |
| Background | `blessings.background` | Ornate Temple Wedding Mandap in Golden Light.png |
| Ganesha | `blessings.ganesha` | Ornate Golden Ganesha with Oil Lamps.png (keyed-black; lamps baked in) |
| Soft leaf wash | `blessings.botanicalShadow` | Sunlit Botanical Shadow Overlay.png |

No reference screenshot used as background. No duplicate lamp sprites over Ganesha.

## Entrance integration

- `showTemporaryWelcome={false}`
- `onComplete` → `blessingsActive=true` + smooth scroll to `#divine-blessings`
- Blessing art preloaded during entrance `preparing` / `opening`
- Replay (`phase === "closed"`) resets blessings, remounts reveal (`revealKey`), scrolls to top
- Completion fires once per opening sequence via existing entrance controllers

## Content

- Telugu: శ్రీ గణేశాయ నమః · శుభ వివాహం  
- EN invocation (short default): Vakratunda Mahakaya / Suryakoti Samaprabha  
- Blessing: May every new beginning be blessed.  
- Names: `weddingConfig.couple` (Goutham / Maduri) — Great Vibes, vertical stack  
- Optional full sloka gated by `blessingsConfig.copy.showFullSloka` (default false)  
- Phase 06 CTA (“Reveal our date”) **hidden** (`showDateNavigation: false`); ornamental chevron only; `#wedding-date` sentinel present

## Animation (Motion)

Staged opacity + slight Y after entrance completion (~0.5–3.5s overlapping). GSAP remains entrance-only. Reduced motion collapses delays via `useSafeReducedMotion`.

## Desktop

Portrait stage mirrors entrance: warm dark surround (`.blessings-shell` / `.blessings-ambiance`), centered `max-width: 30rem` / `100dvh * 0.5625` frame.

## Validation (executed)

| Check | Result |
| --- | --- |
| `npm run assets:validate` | ok · 181 files · 73 registered |
| `npm run lint` | pass |
| `npm run typecheck` | pass |
| `npm run build` | pass |
| `npm run test:entrance` | pass (incl. Phase 05 invariants) |
| Root HTTP | 200 |
| `/dev/blessings-lab` (dev) | 200 |
| Lab in production | `notFound()` when `NODE_ENV === "production"` |

## Diagnostics

`docs/diagnostics/phase-05/` — closed entrance, homepage blessings @390/430, short 320×568, reduced-motion 390, desktop ambient crop, lab preview.

## Guides

- `docs/blessing-scene-guide.md`
- `docs/blessings-integration-contract.md`

## Out of scope (deferred)

Scratch date, countdown, family, rituals, venue, RSVP, soundtrack, deploy.
