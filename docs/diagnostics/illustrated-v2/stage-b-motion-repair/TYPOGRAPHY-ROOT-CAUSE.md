# Typography root-cause — Couple Reveal

## Symptom

Stacked hero lines (`Goutham` / `&` / `Madhuri` / Telugu) sat in `.royal-stack--couple` with only `margin-top: 6–8vh`, large `clamp(2rem, 9vw, 2.65rem)` type, and default line gaps. The block grew downward into the illustrated head zone.

## Contributing factors

1. **Layout, not z-index** — text and art shared one content column; no dedicated upper safe band.
2. **Font scale** — wedding display size was sized for poster drama, not the open arch pocket.
3. **Telugu on the same stack** — added a fourth line through the face region.
4. **Near 9:16 plate** — `object-position` cannot invent headroom; composition headroom is finite (~top 12–18%).

## Fix

1. Dedicated `.royal-couple-title-safe` band with hard `max-height: min(12vh, 5.75rem)`.
2. Compact single-line title: `Goutham & Madhuri` (`.royal-couple-title`).
3. Telugu blessing moved to `.royal-couple-blessing-safe` at the bottom.
4. Softer romantic veil at the top for legibility without covering faces.

## Metrics (post-fix)

| Viewport | Title band ends (from top) |
| --- | --- |
| 320×568 | ~7.8% |
| 390×844 | ~5.9% |
| 430×932 | ~5.6% |
| 1440×900 | ~6.2% |

Evidence: `typography/couple-reveal-*.png`, `typography/COUPLE-BEFORE-VS-AFTER.png`, `typography/metrics.json`.
