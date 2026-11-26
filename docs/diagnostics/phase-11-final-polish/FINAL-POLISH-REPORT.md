# Phase 11 — Final Visual Polish (pre-approval)

**Status:** Awaiting manual visual approval — **not design-approved**  
**Preserved checkpoints:** `a0ed8e7`, `f540eb8`, `53cc956` (Phase 11 refinements before this polish)

---

## Changes in this pass

### Priority 1 — Temple doors
- Hinge origins nudged further into the stone frame (±1%)
- Wider hinge seal strips + threshold seal band under the frame
- Soft drop-shadow on door leaf PNGs to hide alpha fringe leaks

### Priority 2 — Sacred Beginning
- Replaced frosted radial “glass” niches with **opaque sandstone lintel bands** (grain + solid warm stone)
- Side-only feather mask (no translucent oval card chrome)
- Lighter ambient wash so mandap stays saturated

### Priority 3 — Blessings
- Stronger localized floor shade behind ancestral copy
- Brighter ancestral/wedding type with deeper text-shadow
- No new hard horizontal ivory band

### Priority 4 — Family
- Deeper warm base + higher plate saturation/contrast
- Less airy vertical spacing
- Darker parent-name weight/color

### Venue
- **Unchanged** (directions / calendar / details preserved)

---

## Evidence

Folder: `docs/diagnostics/phase-11-final-polish/`  
ZIP: `docs/diagnostics/phase-11-final-polish.zip`

| Capture | Path |
| --- | --- |
| Before (prior Phase 11 after) | `before/` |
| After 390 | `after/390x844/` |
| Responsive | `after/320x568`, `375x667`, `430x932`, `desktop-1440` |
| Forced 25/50/75 | `doors/02–04-doors-*.png` |
| Live mid frames | `doors/live-01.png` … `live-05.png` |
| Contact sheet | `contact-sheet-390.png` |

---

## Technical validation

| Check | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass |
| Horizontal overflow @ 390 | None |

---

## Remaining visual concerns (honest)

1. **Doors** — Live mid-frames still show thin hinge/threshold dark seams; leaves can still feel flat at steep angles.  
2. **Sacred** — Inscriptions are denser sandstone bands (not glass cards), but still read as **text bands over** the mandap rather than carved into architecture.  
3. **Blessings** — Ancestral lines improved via shade, but the brightest floor highlight can still soften the lowest Telugu line; control strip under the plate remains.  
4. **Family** — Warmer and denser; still a high-key ceremonial look rather than deep carved stone.

---

## Verdict

Final polish shipped for review. **Do not treat as design approval.**

Stop here for your manual visual judgment before any further phase work.
