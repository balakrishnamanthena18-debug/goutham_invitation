# Illustrated V2C — Stage B Live Review

**Status:** Stage B integrated · **production design NOT final-approved**  
**Checks:** lint ✅ · typecheck ✅ · production build ✅ · Playwright QA ✅  
**Doors / audio:** preserved in `GrandEntrance`  
**Checkpoints:** `7950a4a` · `e28c4f1` · `82820b0`  

---

## Review pack

| Artifact | Path |
| --- | --- |
| Contact sheet 390 | `CONTACT-SHEET-STAGE-B-390.png` |
| Mobile frames | `390x844/*.png` |
| Large phone | `430x932/*.png` |
| Desktop frame | `1440x900/*.png` |
| Scroll video | `video/*.webm` |
| Timings JSON | `qa-results.json` |

## Integration

- Active plates: `public/wedding/illustrated-v2/scenes/01`–`10`
- Config: `src/config/illustrated-v2.ts` → `royalV2Assets`
- Photographic Royal V2 files retained via `royalV2PhotographicAssets` (inactive)
- Text remains website-layered (no baked EN/TE in plates)
- `data-illustrated-v2="stage-b"` styles soften panels so gouache reads through

## Pre-integration plate refinements

| Scene | Change |
| --- | --- |
| 02 Family | Deeper floor / glow / haze; center kept open |
| 07 Homam | Fire + offering focus |
| 08 Saptapadi | Walking / steps focus (fire secondary) |
| 09 Date | Soft reflection, faint rangoli, temple haze; center open |

Locked plates unchanged: 01 · 03 · 04 · 05 · 06 · 10

## Timing / transitions (390)

Entrance → handoff → sacred succeeded. Scene scroll captures ~450–530 ms settle each (reduced-motion QA). Full scroll video recorded.

## Readability QA (manual from 390 frames)

| Scene | Readability | Notes |
| --- | --- | --- |
| Sacred | Pass | Invocation + blessing clear; Replay intact |
| Family hosts/bride | Pass | Panel readable; center open over enriched plate |
| Couple | Pass | Large names primary |
| Rituals | Pass | Titles/Telugu/captions clear |
| Homam vs Saptapadi | Pass | Distinct compositions |
| Date | Pass | Muhurtham block clear |
| Finale | Pass | Venue + actions work; mid overlay covers couple torsos (pre-existing layout — polish candidate) |

## Outstanding (not blocking Stage B review)

1. Finale venue-action stack still sits over couple mid-frame  
2. Mangalyam photographic inset remains as ceremonial detail over illustrated plate — confirm keep/hide  
3. Production design still needs your visual sign-off  

## Gate

Approve / reject / refine this **Stage B live integration** before final production sign-off.
