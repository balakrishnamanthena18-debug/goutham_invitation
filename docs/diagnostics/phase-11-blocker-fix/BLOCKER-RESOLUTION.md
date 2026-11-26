# Phase 11 — Final Blocker Resolution

**Date:** 2026-11-26  
**Mode:** Smallest corrective fixes only (no redesign, no Phase 12)  
**Preserved checkpoints:** `a0ed8e7`, `f540eb8`, `53cc956` (+ working tip `d7a391e`)  
**Frozen sections (unchanged):** Family · Venue  
**Design approval:** **Not claimed.** Submitted for manual visual review.

Evidence root: `docs/diagnostics/phase-11-blocker-fix/`

---

## 1. Exact root causes

### P0 — Temple doors (hinge + threshold)

1. **Artificial hinge/threshold “seal” layers** (prior polish) painted dark strips that read as seams during live swing. Removed earlier in this blocker pass; not reintroduced.
2. **Door leaf edge treatment:** charcoal `drop-shadow` + dark backplane fill made edge-on leaves flash a black hinge strip against sandstone.
3. **Frame/aperture junction:** `architecture-frame` carries a hard, near-black aperture cut at the sill; once leaves clear the opening, that cut reads as an artificial threshold bar. Empty-doorway aperture ended with a hard opaque cut that fought the sill.
4. **Stage `overflow: hidden` during `revealed` / `camera-enter`:** camera scale clipped the corridor against a charcoal shell, reinforcing a horizontal threshold bar on late frames.
5. Residual thin vertical lines at steep open angles remain partly inherent to single-plane door leaves (paper-thin foreshortening) and soft frame alpha at the hinge columns.

### P1 — Sacred Beginning (floating bands)

Opaque / high-opacity sandstone plinths and wide soft rectangular halos created “pasted card” silhouettes over the mandap. Text was readable but not architecturally integrated.

### P2 — Blessings (Telugu contrast + Reveal seam)

Near-black localized shade (`rgb(16 8 6 / 0.88)`) plus a hard bottom readability falloff made the control zone look like a solid chocolate “Reveal strip,” and the lowest Telugu line competed with bright floor highlights.

---

## 2. Files modified

| File | Change |
| --- | --- |
| `src/app/globals.css` | Door bleed/threshold handling; live frame sill soft-mask; warmer entrance/blessings shells; sacred inscription halo; blessings shade/controls falloff |
| `src/config/entrance-animation.ts` | Hinge nudge ±0.02; camera scale 1.18 |
| `src/components/entrance/EntranceScene.tsx` | Frame `translateZ(42px)`; `entrance-door-frame` class; no seal strips |
| `src/components/sacred/SacredBlessingMessage.tsx` | Minor inscription class wiring (no copy change) |
| `src/components/sections/DivineBlessings.tsx` | Minor controls class wiring (no copy change) |
| `public/assets/backgrounds/entrance/architecture-frame*.webp` | Feathered sill fringe (runtime only) |
| `public/assets/backgrounds/entrance/open-doorway-aperture*.webp` | Feathered bottom aperture cut (runtime only) |
| `scripts/phase-11-blocker-fix-qa.mjs` | Capture harness |

**Not modified:** Family components, Venue components, wedding copy facts.  
**Source originals preserved:** `source-assets/entrance-v2/entrance-architecture-frame.png` and `entrance-open-doorway-aperture.png` restored from backups after patching public webps only.

---

## 3. Before → after (primary)

| Subject | Before (audit) | After (this pass) |
| --- | --- | --- |
| Doors late open | `before/doors-live-04.png` | `doors/live-04.png` |
| Doors late / handoff | `before/doors-live-05.png` | `doors/live-05.png` |
| Sacred | `before/sacred.png` | `after/390x844/13-sacred-beginning.png` |
| Blessings | `before/blessings.png` | `after/390x844/07-divine-blessings.png` |
| Family (regression) | `before/family.png` | `after/390x844/11-family-groom.png` |
| Venue (regression) | `before/venue.png` | `after/390x844/18-venue.png` |

Contact sheet: `contact-sheet-390.png`

---

## 4. Live door animation evidence

| Frame | Path | Notes |
| --- | --- | --- |
| Closed | `doors/01-closed.png` | Closed composite intact; CTA readable |
| Early | `doors/live-01.png` | Inward swing starts |
| Mid | `doors/live-02.png` – `live-03.png` | Corridor reveal |
| Late | `doors/live-04.png` | Primary hinge/threshold check |
| Dolly / late | `doors/live-05.png` – `live-06.png` | Camera / handoff timing |
| Settled | `doors/06-handoff-settled.png` | Lands on blessings |

Playback priority: live frames above (not forced diagnostic poses).

---

## 5. Responsive validation

Captured at: **320×568**, **375×667**, **390×844**, **430×932**, **1440×900** under `after/`.

Spot-checked entrance closed, blessings, sacred, family, venue at each size. No Family/Venue code changes.

---

## 6. Technical checks

| Check | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass |
| Production serve `:3011` + CSS 200 | Pass during capture |

Technical pass ≠ design acceptance.

---

## 7. Remaining defects (honest)

1. **Doors — residual hinge lines:** At steep open angles, thin dark verticals can still appear at pillar/leaf junctions (leaf foreshortening + frame alpha). Improved vs charcoal seals; not fully invisible in every freeze-frame.
2. **Doors — sill junction:** Artificial CSS seal bar removed; feathered frame/aperture + no live overflow clip. A faint natural stone sill / soft junction may still read under scrutiny on late frames.
3. **Sacred — judgment call:** Opaque sandstone bands removed; inscription uses tight glyph halo over mandap. Footer line contrast on busy carved floor is usable but still a material/lighting judgment for reviewers.
4. **Blessings — footer mood:** Hard Reveal strip seam softened to warm falloff; lowest Telugu contrast strengthened. Footer remains intentionally darker for controls — should not read as a hard taped band.

**Family / Venue:** frozen; captured for regression only.

---

## Verdict for reviewers

Blocker fixes are implemented and evidenced.  
**Do not treat this package as design approval.**  
Stop here — await manual review before Phase 12.
