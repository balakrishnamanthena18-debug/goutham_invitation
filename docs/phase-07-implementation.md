# Phase 07 — Family Introductions

**Status:** Complete — awaiting approval before Phase 08  
**Date:** 2026-11-25  
**Reference:** `references/screen-05-family-introduction.jpg`

## Summary

Root invitation continues Date Reveal → Countdown → `#family-introduction` (bride & groom family introductions with ornamental frames and monogram fallback). Phase 08 boundary `#sacred-beginning` is reserved empty. Family section is always scroll-reachable (not gated on scratch).

## Selected assets

| Role | Registry ID | Source |
| --- | --- | --- |
| Background | `family.background` | Golden Temple Wedding Invitation Background.png |
| Portrait frame (groom + bride) | `dateReveal.frame` | Ornate Gold Indian Wedding Frame.png |
| Botanical wash | `blessings.botanicalShadow` | Sunlit Botanical Shadow Overlay.png |
| Unused (landscape) | `dateReveal.ivoryFrame` | Elegant Ivory Gold Floral Wedding Frame.png — ~1.5 aspect; not used for portrait apertures |
| Unused border | `family.transparentBorder` | Reserved; avoided to prevent ornament stacking |

## Architecture

| Piece | Path |
| --- | --- |
| Config | `src/config/family.ts` |
| Types | `src/types/wedding.ts` (`PersonIdentity`, `FamilyDetails` extended) |
| Helpers | `src/lib/family.ts` |
| Section | `src/components/sections/FamilyIntroduction.tsx` |
| Scene / intros | `src/components/family/*` |
| Data context | `src/components/family/FamilyDataContext.tsx` |
| Lab | `/dev/family-lab` (404 in production) |

## Family configuration

Confirmed in `weddingConfig`:

- Groom first name: **Goutham**
- Bride first name: **Maduri**
- Wedding date: **2026-12-04** (Asia/Kolkata)

Optional fields present but null (omitted from UI): full names, surnames, Telugu names, parents, display lines, native places, Telugu family lines, portrait asset IDs, family blessing messages.

Gaps catalogued in `familyContentGaps` (`src/lib/family.ts`) and `docs/family-content-requirements.md`.

## Portraits

- No genuine couple photographs in workspace (`public/assets/couple/.gitkeep` only).
- Monogram fallback: Great Vibes initial (**G** / **M**) on ivory / lotus aperture inside gold frame.
- Replacement: set `families.groom|bride.portraitAssetId` to a registry id + optional `portraitObjectPosition`.

## Copy

- Eyebrow: WITH THE BLESSINGS OF OUR FAMILIES
- EN headline: Two families, one beautiful beginning.
- TE heading: రెండు కుటుంబాల కలయిక
- Union closer + మీ ఆశీస్సులే మా ఆనందం

## Integration

`InvitationExperience`: Entrance → Blessings → Date → Countdown → **FamilyIntroduction** → `#sacred-beginning`.

## Validation

| Check | Result |
| --- | --- |
| `assets:validate` | pass |
| `lint` | pass |
| `typecheck` | pass |
| `build` | pass |
| `test:entrance` | pass |
| `test:date-reveal` | pass |
| `test:family` | pass |
| `/` | 200 |
| `/dev/family-lab` (dev) | 200 |

## Diagnostics

`docs/diagnostics/phase-07/`:

| File | Subject |
| --- | --- |
| `family-opening-390.png` | Section heading |
| `groom-intro-390.png` | Groom monogram + name |
| `bride-intro-390.png` | Bride monogram + name |
| `family-blessing-390.png` | Union closer |
| `family-composition-430.png` | 430px composition |
| `family-short-320.png` | Short mobile viewport |
| `family-desktop-1440.png` | Desktop portrait stage |
| `family-reduced-motion-390.png` | Reduced-motion |
| `monogram-fallback-390.png` | Monogram mode |

Reference compared: `references/screen-05-family-introduction.jpg`.

## Out of scope

Sacred Beginning, rituals, venue, RSVP, soundtrack, deploy. No invented parents/surnames/photos.
