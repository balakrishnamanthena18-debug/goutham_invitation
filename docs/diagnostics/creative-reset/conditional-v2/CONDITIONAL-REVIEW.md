# Creative Reset V2 — Conditional Review Evidence

**Status:** Conditional narrative acceptance · **prototypes not approved** · **production unchanged**  
**Rollback checkpoint preserved:** `7950a4a`  
**Folder:** `docs/diagnostics/creative-reset/conditional-v2/`

---

## 1. Sacred Blessings — alternative comparison

| ID | Frame | Source type | Provenance |
| --- | --- | --- | --- |
| A1 | `A1-sacred-keyed-current.png` | **Real project assets** (composite) | `blessings/temple-archway-with-diyas.webp` + `decorations/architecture/golden-ganesha-with-lamps.webp` |
| A2 | `A2-sacred-mood-generated.png` | **Generated prototype** | AI mood board (not a registry asset) |
| A3b | `A3b-sacred-strongest-mandap-light.png` | **Real project assets** (composite) | `blessings/temple-mandap-golden-light.webp` + cleaned `golden-ganesha-with-lamps.webp` |

### Findings (A1 keyed / arch composite)

| Issue | Observed |
| --- | --- |
| Cutout / black field | `temple-archway-with-diyas.webp` measures **~0 luminance in the lower 30%** — the plate is an arch on black, not a full sanctum. |
| Architectural depth | Pillars / floor / corridor depth are lost below the arch; composition reads as floating header. |
| Lighting | Ganesha plate lighting vs black void is inconsistent; side deepams appear unsupported. |
| Screen-blend attempt | Earlier `mix-blend-mode: screen` worsened void / wash. |

### Findings (A2 mood)

| Strength | Architectural depth, grounded Ganesha, cohesive warm temple light, no couple names. |
| --- | --- |
| Limitation | **Generated** — not an approved registry photograph. Directionally useful only. |

### Findings (A3b strongest asset-grounded)

| Strength | Uses full-environment plate `temple-mandap-golden-light.webp` (bottom luminance ~187) + cleaned Ganesha alpha. Preserves floor/space; no couple names; no dark oval. |
| --- | --- |
| Residual risk | Ganesha is still a **composite overlay** — slight scale/lighting mismatch vs mandap plate may remain under scrutiny. |

**Review recommendation (not approval):** Prefer **A3b** as the production-bound sacred direction among *project assets*; treat **A2** as cinematic target quality.

---

## 2. Mangalyadharana — asset search result

**Search scope:** `public/`, `source-assets/`, registry JSON, `docs/rituals-asset-map.md`, `wedding-rituals.ts`.

**Result: NO authentic Mangalyam / mangalsutra photograph exists.**

Existing related (not acceptable substitutes):

| Asset | Why insufficient |
| --- | --- |
| `rituals/brass-tray-ritual-offerings.webp` | Jeelakarra Bellam still — wrong ritual |
| `dateReveal.frame` / gold frames | Ornamental frame only (already noted as symbolic in Phase 09) |
| `sacred/burgundy-mandap-decor.webp` | Environment only |

**Exact asset requirement (do not placeholder):**

> Photoreal **Telugu mangalyam**: two gold discs (*thali*) on black bead chain, optionally with coral/pendant detail; transparent or ceremonial brass ground; warm temple-matched grading; high enough resolution for near-full-screen mobile hero (~1080px+).

**Corrected concept frame (no fake tray):**  
`B-mangalyadharana-asset-gap.png` — burgundy mandap **environment asset** + explicit gap callout.  
**Source type:** real project environment + documentation overlay (not a ritual hero still).

---

## 3. Couple Reveal

| Frame | `C-couple-reveal.png` |
| --- | --- |
| Source | **Real project asset** — `backgrounds/rituals/wedding-mandap-golden-lamps.webp` + typography overlay |
| Depth | Carved pillars, red drapes, marigold/jasmine, deepams, reflective floor — cinematic |
| Typography | Large **Goutham & Madhuri** + శుభ వివాహం + గౌతమ్ · మాధురి |
| Crowding | Acceptable for prototype; floral density is photographic, not UI clutter |

---

## 4. Family Invitation — copy verification @ 390px

| Frame | `G-family-390-verify.png` |
| --- | --- |
| Source | **Real project asset** — `backgrounds/family/golden-invitation-background.webp` + text |

Checked against `docs/confirmed-wedding-details.md` / `wedding.ts`:

| Field | Match |
| --- | --- |
| Hosts Smt. & Sri Chiranji Vijaya–Vaikuntam | Yes |
| Chi. Goutham · eldest son · same parents | Yes |
| Chi. La. Sou. Madhuri · youngest daughter · Miyapuram Anjali–Laxminarayana Chary · Karimnagar | Yes |
| Telugu parent lines | Yes |
| Bride spelling **Madhuri** | Yes |

Readability on 390px: primary names clear; denser Telugu parent lines remain legible in this prototype but will need spacing care in implementation.

---

## 5. Date & Finale — verified facts

| Frame | Facts shown | Source |
| --- | --- | --- |
| `E-date-muhurtham.png` | Friday · **4 December 2026** · Sumuhurtham **8:30 AM** · **Vrushabha Lagnam** · Hastha | **Real asset** `date-reveal/golden-courtyard-brass-lamps.webp` + text |
| `F-finale-venue.png` | Goutham & Madhuri (small) · **P.M. Convention** · Near D-Mart, Seetharampur, Karimnagar · Directions / Calendar cues | **Real asset** `finale/luxury-mandap-backdrop.webp` + text |

No “Friday Evening”.

---

## 6. Couple → Rituals — sequential transition

| Step | Frame | Content | Source |
| --- | --- | --- | --- |
| 1 | `D1-transition-01.png` | Couple mandap 100% | Real: `wedding-mandap-golden-lamps.webp` |
| 2 | `D2-transition-02.png` | Dissolve mid (~35% ritual) | Real blend mandap → tray |
| 3 | `D3-transition-03.png` | Ritual emerges (~70%) | Real blend |
| 4 | `D4-transition-04.png` | Jeelakarra Bellam plate | Real: `brass-tray-ritual-offerings.webp` |

These are **sequential crossfades of the same two project plates**, not unrelated stills.

---

## Focused review sheets

| File | Description |
| --- | --- |
| `FOCUSED-REVIEW-SHEET.png` | Grid of required evidence frames |
| `FOCUSED-REVIEW-STRIP.png` | Horizontal strip for quick scan |

---

## Summary for your decision

1. Sacred: **A1 fails depth** (arch plate is black-bottomed). **A3b** is strongest *asset-grounded*. **A2** is quality reference only (generated).  
2. Mangalyadharana: **asset missing** — requirement documented; tray not used as substitute.  
3. Couple / Date / Finale / Family: facts and primary compositions verified as above.  
4. Transition: four-step sequential dissolve provided.

**Production implementation remains blocked pending your visual approval.**  
**This document does not grant design approval.**
