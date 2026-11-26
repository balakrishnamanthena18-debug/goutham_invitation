# Stage B motion repair — live review

**Status:** Typography + layered cinematic motion repaired · **production design NOT final-approved**

## Evidence pack

| Item | Path |
| --- | --- |
| Couple before vs after | `typography/COUPLE-BEFORE-VS-AFTER.png` |
| Couple typography viewports | `typography/couple-reveal-*.png` |
| Metrics | `typography/metrics.json` |
| Motion triptychs | `motion-frames/*-01-enter|02-mid|03-settle.png` |
| Full 390 scenes | `390x844/` |
| Journey video | `video/*.webm` |
| Architecture | `ANIMATION-ARCHITECTURE.md` |
| Root cause | `TYPOGRAPHY-ROOT-CAUSE.md` |

## Technical validation

- lint ✅
- typecheck ✅
- production build ✅
- Playwright live capture ✅ (typography + motion + full journey)

## Remaining limitations (honest)

1. JPG plates cannot independently animate baked-in limbs, rice, or fire — overlays **complement**, they do not replace ceremony action frames.
2. Flame/garland overlays are decorative transparent assets; blend modes are tuned but not pixel-perfect masks of the painted deepams.
3. True walking / Mangalyam-tying / rice-pouring character animation still needs illustrated frame sequences or short clips if required later.
4. Finale venue-action stack still occupies mid-frame over the walking couple (layout polish candidate).

## Gate

Stop for visual approval. Do not treat production design as approved.
