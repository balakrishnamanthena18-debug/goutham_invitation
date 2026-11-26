# Couple Reveal — cinematic finish review

**Character illustration:** APPROVED (unchanged plate)  
**Live Couple Reveal design:** NOT yet approved  

## What changed (Couple only)

1. **Typography** — larger stacked `Goutham / & / Madhuri` in wedding maroon display serif; website layer only; no Telugu strip / panels.
2. **Crop** — upper-weighted media inset so 390×844 prioritizes arch + names + faces.
3. **5s sequence** — camera 0–1s → warm light/petals ~1s → names 2–3s → settle 3–5s; names remain at opacity 1.
4. **Environment** — soft side-only garland sway, deepam flicker, restrained petals, warm atmosphere breath.

## Evidence

| Item | Path |
| --- | --- |
| Motion strip | `COUPLE-MOTION-0-1-2-3-5S.png` |
| Settled | `AFTER-settled-390.png` / `couple-5s.png` |
| Before vs after | `BEFORE-VS-AFTER.png` |
| BBox / opacity | `bbox-metrics.json` |
| Frame deltas | `motion-diff.json` |
| WebM | `video/*.webm` |

### Bounding-box / readability (390×844)

- Font size: **37.44px**
- Title band bottom: **~15.4%** of scene height (above heads)
- Opacity: `0` at 0–1s → Goutham mid-fade at 2s → both **1.0** at 3s and **still 1.0** at 5s

### Motion deltas (mean abs)

0→1: 12.5 · 1→2: 22.9 · 2→3: 22.4 · 3→5: 14.9

## Technical

- lint ✅ · typecheck ✅ · build ✅
- localhost:3000 preserved (restart via SIGTERM only)

## Remaining limitations

- Side garland overlays are soft decorative assets, not pixel-masks of the painted toran.
- True character performance still requires illustrated frame sequences if ever needed.
- Other scenes untouched by design.
