# Phase 04D Implementation — Cinematic Atmosphere, VFX & Audio Foundation

**Status:** Complete — awaiting approval before Phase 04E  
**Date:** 2026-11-25  
**Public URL:** http://localhost:3000/  
**Lab URL:** http://localhost:3000/dev/entrance-lab (development only)

## Summary

Enhanced the Phase 04C door sequence with restrained photorealistic atmosphere: soft deepam flame overlays, sprite-based petals (ambient + ceremonial shower), subtle golden dust, and doorway illumination that responds to entrance phases. Audio event bus prepared; **no audio files are present** yet (silent / no mute control on homepage).

## Door rotation verification (critical)

CSS convention: **+Z toward the viewer**; `rotateY` → `z′ = −x · sin(θ)`.

| Leaf | Free-edge local X from hinge | Previous angles | Corrected angles | Free-edge Z |
| --- | --- | --- | --- | --- |
| Left | ≈ +83px (seam right of hinge) | −84° → **+Z (outward)** | **+84°** | **−Z (inward)** |
| Right | ≈ −95px (seam left of hinge) | +84° → **+Z (outward)** | **−84°** | **−Z (inward)** |

Hinges unchanged: left `26.99% 49.31%`, right `72.79% 49.31%`. Perspective `1600px` / `50% 46%` retained.

## Flame anchors (4)

Measured from the 900×1600 master bright warm cores (hanging bowls + standing deepam cups):

| ID | Normalized (x, y) | Treatment |
| --- | --- | --- |
| `hanging-left` | 0.090, 0.328 | soft-light overlay |
| `hanging-right` | 0.915, 0.330 | soft-light overlay |
| `standing-left` | 0.078, 0.602 | soft-light overlay |
| `standing-right` | 0.912, 0.590 | soft-light overlay |

**Duplication prevention:** sprite is a low-opacity `soft-light` / glow flicker on top of baked photographic flames — not opaque second silhouettes. Asset: `effects.transparentFlame`.

## Petals

- All **21** sprites: `effects.petal01`–`effects.petal21`
- Canvas renderer, seeded `mulberry32`, single rAF loop, paused when hidden
- Ambient (closed): **8** standard / 5 low / 10 high
- Ceremonial shower (opening→entering): **20** standard / 12 low / 24 high
- Depth groups: background / midground / foreground

## Golden dust

Canvas motes, low opacity, disabled on `low` quality and reduced-motion. Standard ≈18 particles.

## Lighting

`AmbientLighting` soft-light radial warmth keyed to phase (`closed` / `preparing` / `opening` / `entered`). No full-screen flashes.

## Quality profiles

| Profile | Ambient petals | Shower | Dust | Flame glow |
| --- | --- | --- | --- | --- |
| low | 5 | 12 | off | off |
| standard | 8 | 20 | 18 | on |
| high | 10 | 24 | 28 | on |

Default from coarse device heuristic (`hardwareConcurrency` / `deviceMemory`); lab can override.

## Audio

| File | Status |
| --- | --- |
| wedding-theme.mp3 | **Missing** |
| temple-bell.mp3 | **Missing** |
| door-opening.mp3 | **Missing** |
| ambient-temple.mp3 | **Missing** |
| transition-chime.mp3 | **Missing** |

`useEntranceAudio` probes `/assets/audio/*`, emits events on phase changes after guest activation, and stays silent when files are absent. **No mute control** is shown without playable audio.

## Components

| Path | Role |
| --- | --- |
| `src/config/entrance-effects.ts` | Anchors, quality, petal IDs |
| `src/config/entrance-audio.ts` | Audio manifest / events |
| `src/components/effects/*` | Flames, petals, dust, lighting, atmosphere, audio UI |
| `src/hooks/useAmbientEffects.ts` | Phase → effect flags |
| `src/hooks/useEntranceAudio.ts` | Audio bus |

## Performance (measured)

Entered-state ambient loop on desktop emulation: **~60 FPS** (avg frame 16.65ms over 40 samples). Not a continuous FPS badge in the lab (no fabricated meters).

## Diagnostics

`docs/diagnostics/phase-04d/` — closed / opening / entered (390 + 1440) plus wick inspection crops.

## Validation

| Check | Result |
| --- | --- |
| assets:validate | Pass |
| lint | Pass |
| typecheck | Pass |
| build | Pass |
| GET / | 200 |
| Prod `/dev/entrance-lab` | 404 |
| Audio control on homepage | Hidden (no files) |

## Remaining limitations

- Flat door plates lack physical thickness at extreme angles  
- Flame overlays are subtle by design (baked flames remain)  
- No approved audio yet  
- Dust/petals are 2D canvas compositing, not volumetric  

## Out of scope

Phase 04E polish audit · Phase 05 Ganesha · scratch / RSVP / deploy
