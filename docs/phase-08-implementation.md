# Phase 08 — The Sacred Beginning (మంగళారంభం)

**Status:** Complete (Phase 09 now owns `#wedding-traditions`)  
**Date:** 2026-11-25  
**Reference:** `references/screen-06-personal-invitation-sacred-beginning.jpg`

## Summary

Root invitation continues FamilyIntroduction → `#sacred-beginning` (ceremonial mandap storytelling + bilingual sacred typography) → `#wedding-traditions` (Phase 09 WeddingTraditions). Not gated on scratch.

## Selected assets

| Role | Registry ID | Notes |
| --- | --- | --- |
| **Background (selected)** | `rituals.mandapLamps` | Full mandap plate — architecture, garlands, deepams, kalasam pots baked in |
| Soft shadow | `blessings.botanicalShadow` | Low-opacity multiply wash |
| Lamp atmosphere | CSS `.sacred-lamp-glow` | Soft gold radials — no flame sprites |
| Lab preview only | `rituals.talambraluBowl`, `rituals.toran` | Not stacked in production (would duplicate baked décor) |

## Missing / deferred

| Item | Status |
| --- | --- |
| Isolated Mangala Kalasam cutout | Missing — kalasam-style pots present **baked** into mandap plate |
| Homam / sacred-fire plate | Missing — deepams baked into plate; reserved for Phase 09 if confirmed |
| Isolated pasupu / kumkuma stills | Missing |
| Couple photograph (reference upper card) | Not used — genuine photos unavailable; avoid stock faces |

## Architecture

| Piece | Path |
| --- | --- |
| Config | `src/config/sacred-beginning.ts` |
| Events | `src/lib/sacred-beginning-events.ts` |
| Section | `src/components/sections/SacredBeginning.tsx` |
| Scene / copy | `src/components/sacred/*` |
| Lab | `/dev/sacred-beginning-lab` (404 in production) |

## Copy

- Eyebrow: AN AUSPICIOUS BEGINNING  
- TE: మంగళారంభం  
- EN: The Sacred Beginning  
- Virtues: FAITH · LOVE · BLESSINGS  
- Message + Telugu supporting line  
- Phase 09 cue text only (`showTraditionsNavigation: false`)

## Integration

`InvitationExperience`: … → FamilyIntroduction → **SacredBeginning** → `#wedding-traditions`.

## Validation

| Check | Result |
| --- | --- |
| `assets:validate` | pass |
| `lint` / `typecheck` / `build` | pass |
| `test:entrance` / `test:date-reveal` / `test:family` / `test:sacred-beginning` | pass |
| `/` · `/dev/sacred-beginning-lab` (dev) | 200 |

## Diagnostics

`docs/diagnostics/phase-08/`:

| File | Subject |
| --- | --- |
| `sacred-opening-390.png` | Opening composition |
| `sacred-complete-390.png` | Full scene @390 |
| `sacred-complete-430.png` | Full scene @430 |
| `sacred-short-320.png` | Short mobile |
| `sacred-desktop-1440.png` | Desktop portrait stage |
| `sacred-reduced-motion-390.png` | Reduced motion |
| `family-to-sacred-transition.png` | Family → sacred scroll join |
| `inspect-mandap-*.png` | Plate inspection (baked décor) |

## Out of scope

Ritual sequence (Phase 09), venue, RSVP, soundtrack, deploy. No invented ceremony schedules.
