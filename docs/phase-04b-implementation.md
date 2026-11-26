# Phase 04B Implementation — Production Cinematic Temple Entrance

**Status:** Complete — awaiting visual approval  
**Date:** 2026-11-25  
**Public URL:** http://localhost:3000/

## Summary

Replaced the Phase 03 temporary ivory homepage with a full-bleed cinematic temple entrance using the verified Phase 04A.1 asset stack. Temporary functional reveal (fade doors → open doorway → inner mandap) is implemented; true CSS 3D hinge animation remains Phase 04C.

## Components

| File | Role |
| --- | --- |
| `src/app/page.tsx` | Root route → `GrandEntrance` only |
| `src/components/sections/GrandEntrance.tsx` | Orchestrates phase state, welcome, controls |
| `src/components/entrance/EntranceScene.tsx` | Shared-coordinate architectural layers |
| `src/components/entrance/EntranceTypography.tsx` | GM monogram + invitation copy |
| `src/components/entrance/EntranceControls.tsx` | Open / Replay buttons |
| `src/components/entrance/TempleDoorLayer.tsx` | Registry-backed full-canvas layer image |

## Layer stack (shared `object-fit: cover` + center)

1. `entrance.innerMandap` (entered)
2. `entrance.primaryBackground` (closed anchor)
3. `entrance.emptyDoorway` (revealing)
4. `entrance.leftDoor` + `entrance.rightDoor` (closed)
5. `entrance.doorFrame` (closed + revealing)
6. Localized readability veil (closed)
7. Typography / welcome
8. Controls

Door derivatives re-optimized to **900×1600** (same max edge as backgrounds) so registration matches the frame.

## Temporary reveal (not final door animation)

1. Guest taps **Open the invitation** (duplicate clicks blocked).
2. Typography fades; doors fade.
3. Aperture-masked open doorway + architecture frame remain.
4. Crossfade into inner mandap.
5. Welcome copy: Goutham & Maduri.
6. **Replay entrance** restores closed state.

`prefers-reduced-motion` shortens durations via Motion + existing global CSS.

## Typography

- Monogram: `WeddingMonogram` (ivory)
- Eyebrows: Cormorant tracking, pale gold
- “You are invited”: hero serif
- Names: Great Vibes
- Date: **04 DECEMBER 2026**
- CTA: ivory/champagne `ElegantButton` with gold border ornaments

## Desktop treatment

Portrait stage centered (`~0.5625 × viewport height`, max 30rem) over dark temple ambience — no stretched master, no ivory letterboxing on the homepage body.

## Screenshots

`docs/diagnostics/phase-04b/`

- `closed-430.png` — mobile closed
- `entered-430.png` — mobile entered / welcome
- `closed-1440.png` — desktop closed
- `entered-1440.png` / `open-reveal-1440.png` — desktop reveal states

## Validation

| Check | Result |
| --- | --- |
| `assets:validate` | Pass |
| `lint` | Pass |
| `typecheck` | Pass |
| `build` | Pass |
| `GET /` | 200 — cinematic entrance |
| Prod `/dev/*` | Still 404 |

## Out of scope (later phases)

- CSS 3D hinge door animation (04C)
- Flame / petal / audio (04D)
- Subsequent invitation sections (05+)

## Known / residual notes

- Temporary reveal is a restrained crossfade, not the final synchronized hinge motion.
- Open-doorway AI plate can show mild interior streaking in places; aperture mask + frame still preserve master exterior.
- Final visual approval should be made on a real device / browser against `/` and the four lab states.
