# Phase 04C Implementation — Realistic CSS 3D Temple Door Animation

**Status:** Complete — awaiting approval before Phase 04D  
**Date:** 2026-11-25  
**Public URL:** http://localhost:3000/  
**Lab URL:** http://localhost:3000/dev/entrance-lab (development only)

## Summary

Replaced the Phase 04B temporary fade reveal with a hinge-accurate CSS 3D inward double-door sequence driven by a single GSAP timeline. The closed guest view is a reconstructed layered stack (`emptyDoorway` + door leaves + `doorFrame`) — not the baked closed master — so opening reveals the corridor aperture, not a second closed door plate.

## CSS 3D door implementation

| Concern | Implementation |
| --- | --- |
| Perspective | `1600px`, origin `50% 46%` on `.entrance-stage` |
| Door leaves | Independent wrappers; `preserve-3d`; `backface-visibility: hidden` |
| Hinges | `transform-origin` from geometry (not image center) |
| Motion owner | GSAP only for `rotateY` / camera transform (Motion unused on those) |
| Architecture | Frame stays stationary inside the camera wrapper; never rotates |

### Hinge transform origins

Derived from `src/config/entrance-geometry.json` via `hingeOrigin()`:

| Leaf | Normalized hinge | CSS `transform-origin` |
| --- | --- | --- |
| Left | `(0.2699, 0.4931)` | `26.99% 49.31%` |
| Right | `(0.7279, 0.4931)` | `72.79% 49.31%` |

### Final door rotation angles

| Leaf | Closed | Open |
| --- | --- | --- |
| Left | `0°` | **`+84°`** (corrected in Phase 04D) |
| Right | `0°` | **`−84°`** (corrected in Phase 04D) |

Phase 04D free-edge Z math verified inward (−Z). Earlier −/+ signs moved free edges toward the viewer.

## Scene layer order (shared 900×1600 registration)

1. Inner mandap (`opacity` 0 → 1 during enter)
2. Aperture-masked open doorway
3. Left wooden door
4. Right wooden door
5. Stationary architectural frame
6. Readability overlay (outside camera zoom)
7. Invitation typography / welcome
8. Interactive controls

`entrance.primaryBackground` is **not** left behind the animated leaves during the interactive scene (avoids baked-door ghosting).

## Animation timeline (`useEntranceSequence`)

States: `closed` → `preparing` → `opening` → `revealed` → `entering` → `entered`

Approximate cinematic budget (~4.1s total token sum):

| Stage | Duration | Behavior |
| --- | --- | --- |
| Typography fade | 0.4s | Copy + readability fade |
| Anticipation | 0.3s | Brief hold |
| Door open | 1.8s (+0.06s stagger) | `power3.inOut` heavy wood easing |
| Hold revealed | 0.3s | Corridor appreciation |
| Camera enter | 0.85s | Scale `1 → 1.18`, `yPercent -2.5`, mandap crossfade |
| Settle | 0.4s | Welcome copy |

Config: `src/config/entrance-animation.ts`  
Controller: `src/hooks/useEntranceSequence.ts`

### Reduced motion

Short non-rotating crossfade into mandap (`~0.55s`); doors snap to open angles without the 4s cinematic path. **Skip animation** available during active phases.

### Replay / interruption

Replay kills the timeline, resets transforms/angles/camera/typography, restores `closed`. Visibility change pauses/resumes; unmount kills timeline; busy state temporarily locks document overflow and clears it on completion.

## Entrance laboratory

`/dev/entrance-lab` now includes **Cinematic sequence laboratory**:

- Play / Pause / Resume / Reset / Skip → entered  
- Timeline scrubber  
- Live state, door angles, camera progression  
- Angle presets: 0° / 25° / 45° / 65° / Final (±84°) / Inner mandap  
- Optional hinge overlays  

Production homepage never mounts these controls.

## Visual diagnostics

Stored in `docs/diagnostics/phase-04c/`:

| File | State |
| --- | --- |
| `closed-390.png` | Mobile closed |
| `open-25pct-390.png` | ~25° open |
| `open-50pct-390.png` | ~45° open |
| `open-75pct-390.png` | ~65° open |
| `open-full-390.png` | Fully open (±84°) |
| `sequence-mid-390.png` / `camera-transition-390.png` | Live GSAP mid/enter |
| `entered-390.png` | Welcome entered |
| `closed-1440.png` / `entered-1440.png` | Desktop portrait stage |

## Validation

| Check | Result |
| --- | --- |
| `npm run assets:validate` | Pass (181 files, 0 errors) |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass |
| `GET /` | 200 |
| Broken images | None observed |
| Replay | Restores closed repeatedly |
| Approved original assets | Unchanged (no regeneration) |

## Remaining visual limitations

- Photographic compositing — not true volumetric door thickness / side faces  
- Extreme angles foreshorten flat door plates; no modeled edge bevel  
- Lighting cues remain photographic; no heavy secondary light beams  
- Flames, petals, and audio reserved for Phase 04D  

## Out of scope (Phase 04D+)

Flame flicker, falling petals, music/bells, later wedding sections, Supabase, deployment.
