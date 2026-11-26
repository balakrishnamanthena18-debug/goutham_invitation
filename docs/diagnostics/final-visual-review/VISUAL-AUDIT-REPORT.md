# Final Visual QA — Production Homepage

**Status:** Awaiting manual visual approval  
**Checkpoint:** `a0ed8e7` — *checkpoint: repaired presentation before final visual QA*  
**Captured:** 2026-11-26T07:06:58.681Z  
**Target:** Production root `/` (not `/dev/*`)  
**Viewports:** 390×844, 430×932, 1440×900  
**Reduced motion:** Separate diagnostics under `reduced-motion/`  
**No redesign performed in this pass.**

---

## Technical checks (not design approval)

| Check | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| Cursor Problems / Tailwind `suggestCanonicalClasses` | **Not** compiler failures — IntelliSense only |
| Horizontal overflow | None measured across chapters |
| Native scroll after entrance | Works (`nativeScrollWorks: true`) |
| Downstream gated before open | Yes (`blessings` not in DOM/visible before open) |
| Body/html overflow during lock | `hidden` |

Passing lint/typecheck **does not** equal design approval.

---

## Capture inventory

| Folder | Contents |
| --- | --- |
| `mobile-390/` | Full chapter set + door poses 01–05, 05b, 07–19 (primary) |
| `mobile-430/` | Chapters + doors 01/03/05/05b/06 (lean door set) |
| `desktop-1440/` | Same lean set; stage width ~672px centered |
| `transitions/` | 390 handoff mid + chapter boundaries |
| `reduced-motion/` | RM diagnostics (lean door set + chapters) |
| `contact-sheet-mobile-390.png` | Chapter-order contact sheet |
| `metrics/*.json` | Computed styles per viewport |

Door 25% / 75% poses exist on **primary mobile-390 only**; 50% / fully open / live mid exist on all viewports.

ZIP: `docs/diagnostics/final-visual-review.zip`

---

## Cinematic entrance

| Criterion | Finding |
| --- | --- |
| Doors rotate inward | **Partial pass.** Live mid (`05b-doors-live-mid.png`) shows solid wood leaves swinging open with depth. Forced mid-poses (`02`–`04`) are diagnostic overlays and can look ghosted — treat **live mid / fully open** as ground truth for motion. |
| Doorway clean when open | **Mostly.** Fully open frame is readable; handoff mid (`transitions/06-handoff-mid.png`) shows edge bleed / pillar cut-out against the black shell and a jagged bottom clip. |
| No downstream before open | **Pass.** Metrics: `downstreamBeforeOpen.blessings = false`. |
| No automatic `scrollIntoView` jump feel | **Ambiguous.** After handoff, `scrollY` equals viewport height (390→844, 430→932, 1440→900). Transition uses cinematic handoff, not visible continuous page scroll of content under doors, but scroll position is advanced by one viewport when blessings lands. |
| Blank frames / layout jumps | **Concern.** Handoff mid shows black shell + clipped corridor; blessings then lands with a hard cut into the ivory plate. Not a blank white flash, but continuity is uneven. |
| Native scroll after | **Pass.** |

**Recording:** Still-frame sequence captured (closed → 25/50/75 → open → live mid → handoff mid). Full video recording was not produced by the capture harness.

---

## Global computed-style notes

- Section `backgroundColor` is often `rgba(0,0,0,0)`; visual fill comes from plates + overlays (`*-ambiance`, `*-readability`, washes).
- **Blessings contrast trap:** sampler walks to shell `rgb(18, 9, 12)` for kumkum text → reported contrast ~1.5. Visually, text sits on the light ivory photographic plate. Treat those numbers as **false failures** for kumkum-on-ivory; still inspect soft/washed areas by eye.
- Overlay elements report `opacity: 1` (CSS class opacity); wash strength is in the layer styles, not element opacity.
- Desktop stage width is **672px** inside a 1440 viewport (invitation stage constraint) — expected, not overflow.

---

## Chapter findings (primary: 390)

### 1–5. Temple doors
- Closed entrance composition is strong (garlands, deepams, teak).
- Forced 50% pose (`03-doors-50.png`) shows **ghosted** leaves with interior visible through wood — diagnostic artifact; do not treat as production mid-animation.
- Live mid (`05b`) looks solid and cinematic.
- Fully open doorway is usable; watch handoff bleed (above).

### 6. Cinematic handoff
- Mid frame: corridor visible, doors at edges, **left-side asset bleed** and bottom clip against black shell.
- Not design-approved for polish.

### 7. Divine Blessings
- Ganesha plate present; names Goutham & Madhuri readable in kumkum.
- Lower blessing lines and “Reveal our date” sit on bright floor → **soft / low visual contrast**.
- Hard taupe band below the plate feels disconnected from the scene.
- Metrics false-low contrast vs dark shell (see note above).

### 8–9. Scratch plaque
- Before/after captures present; plaque interaction retained (no redesign this pass).

### 10. Countdown
- Champagne on deep burgundy reads clearly (computed contrast ~16.6 for titles).
- Tall dark falloff into family ivory is intentional but creates a large black void at the boundary.

### 11–12. Family (repair check)
| Check | Result |
| --- | --- |
| Washed-out typography | **Improved vs broken redesign.** Kumkum on ivory `rgba(247,235,213,0.9)` contrast ~11. Names 37.6px. |
| Equal bride/groom hierarchy | **Pass** (matched sizes). |
| Readable parent info | **Pass** computed (~10–13.7); visually still soft brown-on-cream. |
| Excessive blank space | **Mild concern** — generous vertical padding between header, name, and jharokha; not empty failure, but airy. |
| Plate | Soft floral watermark; readable, not rich photographic depth. |

### 13. Sacred Beginning (repair check)
| Check | Result |
| --- | --- |
| Mandap richness | **Preserved** — gold pillars, jasmine, lamps, fairy lights visible. |
| Ivory panels | **Present as solid/near-solid rectangles** over architecture — readable (contrast ~11 / ~10.2) but **feel like floating cards** disconnected from the mandap. |
| Generic cards | **Fail design intent** — rectangular ivory panels with thin gold borders sit on top of the photograph rather than integrating into architecture. |

### 14–17. Rituals
- Jeelakarra Bellam, Mangalya Dharana, Talambralu, Saptapadi captured.
- Titles kumkum-on-ivory ~11 contrast.
- Prev/Next brass labels ~4.48 (borderline); Previous at `opacity: 0.35` when disabled.

### 18–19. Venue (repair check)
| Check | Result |
| --- | --- |
| Clipped background plate | **No hard clip observed** on 390; soft-focus interior fills stage. |
| Excessive empty space | Moderate vertical rhythm; content continuous. |
| Ceremony details | Clear: Friday, 04 December 2026, 08:30 AM IST, Vrushabha Lagnam / Hastha Nakshatram, P.M. Convention address. |
| Directions / calendar | Venue actions frame captured (`19-venue-actions.png`); controls present. |
| Secondary gold labels | ~4.48 contrast (శ్రీరస్తు / JOIN US…) — borderline, not washed white. |

---

## Boundary transitions (`transitions/`)

| Boundary | Note |
| --- | --- |
| Blessings → date | Soft continuity into scratch |
| Countdown → family | Dark→ivory hard shift with black gap |
| Family → sacred | Ivory → mandap photo |
| Sacred → rituals | Mandap cards → cream traditions header; grey/taupe band |
| Rituals → venue | Continuous cream→venue plate |

---

## Reduced motion

Full parallel set under `reduced-motion/`. Entrance still gates downstream; scroll and chapter content available. Use for a11y regression only — primary visual review used motion **enabled**.

---

## Verdict

**Not design-approved.**

Repairs restored readable family/venue compositing and kept sacred mandap photography, but:

1. Sacred ivory panels still read as floating cards.  
2. Blessings lower text + handoff mid still show softness / bleed.  
3. Door forced-pose diagnostics ghost; live open path is better but handoff is not clean.  
4. Family remains soft/airy rather than premium-dense.

**Phase 11 remains paused. No speculative CSS changes were made in this QA pass.**

Awaiting your manual review of:

- `docs/diagnostics/final-visual-review/`
- `docs/diagnostics/final-visual-review.zip`
- Contact sheet: `contact-sheet-mobile-390.png`
