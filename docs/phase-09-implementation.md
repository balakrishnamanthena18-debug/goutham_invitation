# Phase 09 — Authentic Telugu Wedding Rituals

**Status:** Complete — awaiting approval before Phase 10  
**Date:** 2026-11-25  
**Section:** `#wedding-traditions` on production `/`

## Summary

Root invitation continues SacredBeginning → `#wedding-traditions` (cinematic Telugu ritual storytelling) → `#wedding-venue` (Phase 10 boundary, empty). Rituals are cultural storytelling only — not a confirmed ceremony schedule or order.

## Rituals shipped

| Order | ID | Telugu | English | Artwork | Notes |
| --- | --- | --- | --- | --- | --- |
| 01 | `jeelakarra-bellam` | జీలకర్ర బెల్లం | Jeelakarra Bellam | `rituals.jeelakarraBellam` | Photographic brass tray |
| 02 | `mangalya-dharana` | మాంగల్యధారణ | Mangalya Dharana | Symbolic (`dateReveal.frame` + మా) | No authentic mangalyam photo |
| 03 | `talambralu` | తలంబ్రాలు | Talambralu | `rituals.talambraluBowl` | + procedural rice shower |
| 04 | `saptapadi` | సప్తపది | Saptapadi | `rituals.mandapLamps` | + seven lotus step markers |
| 05 | `arundhati-darshanam` | అరుంధతి దర్శనం | Arundhati Darshanam | — | **Disabled** — no suitable asset / unconfirmed |

## Architecture

| Piece | Path |
| --- | --- |
| Config | `src/config/wedding-rituals.ts` |
| Events | `src/lib/ritual-events.ts` |
| Section | `src/components/sections/WeddingTraditions.tsx` |
| Ritual UI | `src/components/rituals/*` |
| Lab | `/dev/rituals-lab` (404 in production) |

## Production integration

- `InvitationExperience` mounts `<WeddingTraditions />` after SacredBeginning
- SacredBeginning cue: `showTraditionsNavigation: true` → `#wedding-traditions`
- Native vertical scrolling preserved; navigator scrolls to `#ritual-{id}` without locking scroll
- Venue cue copy shown; `showVenueNavigation: false` (no broken Phase 10 link)

## Missing assets (non-blocking)

| Asset | Essential? | Mitigation |
| --- | --- | --- |
| Authentic Telugu mangalyam photograph | Preferred | Symbolic gold-frame + మా composition |
| Homam / Agni plate | No for Phase 09 | Mandap plate for Saptapadi; no fake fire |
| Isolated pasupu / kumkuma | No | Not required for shipped rituals |
| Arundhati visual | No | Ritual disabled via config |

### Image-generation prompt — authentic mangalyam (optional)

> Isolated authentic Telugu mangalyam (two disc pendants on turmeric-yellow sacred thread with black beads), centered on soft ivory silk, warm natural light, no model, no watermark, transparent or clean cutout suitable for web compositing, portrait aspect ~3:4, high detail brass/gold metal.

## Checks executed

| Check | Result |
| --- | --- |
| `npm run assets:validate` | Pass (181 files, 73 registered) |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass |
| `npm run test:rituals` | Pass |
| `npm run test:sacred-beginning` | Pass |
| `npm run test:family` | Pass |
| `npm run test:date-reveal` | Pass |
| `npm run test:entrance` | Pass |
| Root `/` HTTP | 200 |
| `/dev/rituals-lab` (dev) | 200 |

## Diagnostics

Screenshots: `docs/diagnostics/phase-09/`

## Phase 10 readiness

Boundary `#wedding-venue` present. Do not invent venue address, muhurtham, or maps until confirmed. Stop for explicit approval before Phase 10.
