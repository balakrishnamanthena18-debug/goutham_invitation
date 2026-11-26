# Phase 04A.1 Implementation — Entrance Asset Import & Mask Validation

**Status:** Complete — awaiting visual approval of lab states before Phase 04B  
**Date:** 2026-11-25

## Approved door / frame extracts

| File | Registry | Notes |
| --- | --- | --- |
| `entrance-door-left.png` | `entrance.leftDoor` | True alpha · full canvas |
| `entrance-door-right.png` | `entrance.rightDoor` | Seam 0.4835 |
| `entrance-architecture-frame.png` | `entrance.doorFrame` | Transparent aperture |

Closed reconstruction vs master: **mean RGB diff = 0** (re-verified after interior import).

## Interior backgrounds (final import)

| Source | Production derivative | Registry |
| --- | --- | --- |
| `entrance-open-doorway.png` (941×1672) | `entrance-open-doorway-aperture.png` | `entrance.emptyDoorway` |
| `entrance-inner-mandap.png` (normalized 941×1672) | same | `entrance.innerMandap` |

### Open doorway alignment

- AI full-plate exterior mean RGB diff vs master: **15.75** → discarded
- Aperture mask from architecture frame (~22.9% of canvas)
- Hybrid diagnostic: master exterior + open interior → `public/assets/diagnostics/entrance-open-hybrid.webp`
- Lab Opening / Revealed show aperture interior under frame + doors (no checkerboard)

### Inner mandap

- Warm sandstone corridor, brass lamps, red silk, floral continuity with entrance
- Central negative space suitable for Ganesha + typography (Phase 05)
- No people / deity statues / text

## Optional FX (preserved)

- `effects.transparentFlame`
- `effects.petal01` … `effects.petal21` (21 sprites)

## Lab diagnostics

`/dev/entrance-lab` presets: Closed · Opening (temp rotateY) · Revealed · Entered

## Validation

| Check | Result |
| --- | --- |
| `assets:audit` | Pass |
| `assets:optimize` | Pass (70 ready) |
| `assets:validate` | Pass |
| lint / typecheck / build | Pass |
| Prod `/dev/entrance-lab` | 404 |
| Root PNGs / references | 47 / 10 preserved |

## Phase 04B readiness

**Technically ready** after your visual approval of the four lab states.  
Do **not** implement production CSS 3D animation yet (Phase 04C).
