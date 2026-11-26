# Phase D — Royal V2 Implementation Summary

**Status:** Implemented for manual visual acceptance · **Production design NOT approved**  
**Storyboard:** conditionally approved direction  
**Rollback:** `7950a4a`  
**Pre-Phase-D checkpoint:** `e28c4f1`  

---

## What shipped

Post-door experience rebuilt as a Royal V2 cinematic journey using approved photographic plates.

**Preserved**
- Temple-door opening (`GrandEntrance` + GSAP)
- Entrance interactions / skip / replay
- Audio mute control on entrance
- Directions + copy address + ICS + Google Calendar (`VenueActions` on Finale)
- Reduced-motion: parallax/petals/flames disabled via `prefers-reduced-motion`

**Narrative order**
1. Doors → 2. Sacred Blessings (no couple names) → 3–4. Family `02a`/`02b` → 5. Couple Reveal (only large names) → 6. Jeelakarra (cumin–jaggery ceremony plate) → 7. Mangalyadharana (+ authentic Mangalyam) → 8. Talambralu → 9. Homam → 10. Saptapadi (steps + labels) → 11. Date/Muhurtham → 12. Finale/Venue

**Not carried into primary flow (by storyboard)**
- Scratch-card date reveal
- Countdown section
- Prior card-based blessings / family / rituals layouts

---

## Technical validation

| Check | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass |
| Viewport captures | 320 / 375 / 390 / 430 / 1440 — ok |
| Mobile recording | `mobile-experience-390.webm` |

---

## Deliverables in this folder

- `CONTACT-SHEET-MOBILE-390.png`
- `390x844/*.png` (+ other viewport folders)
- `mobile-experience-390.webm`
- `qa-results.json`
- `CHANGED-FILES.md`
- `OUTSTANDING-ISSUES.md`
- `TECHNICAL-VALIDATION.md`

Live site for manual review: production serve used for QA on **http://127.0.0.1:3010** (do not treat as design approval).
