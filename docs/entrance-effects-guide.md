# Entrance Effects Guide

Config: `src/config/entrance-effects.ts`  
Orchestrator: `EntranceAtmosphere` inside the camera wrapper (tracks cinematic scale).

## Layer intent

| Effect | Technique | Notes |
| --- | --- | --- |
| Deepam flames | DOM + CSS keyframes | 4 wick anchors; soft-light over baked lamps |
| Ambient / shower petals | Single canvas | 21 sprite sheet assets |
| Golden dust | Single canvas | Optional; off on low / reduced-motion |
| Illumination | CSS radial soft-light | Phase-driven opacity |

## Phase mapping

| Phase | Flames | Petals | Dust | Illumination |
| --- | --- | --- | --- | --- |
| closed | yes | ambient | yes | calm |
| preparing | yes | ambient | yes | warm anticipation |
| opening / revealed / entering | yes | shower | yes | interior emphasis |
| entered | yes | ambient (calmer density via target drop) | yes | calm mandap |

## Reduced motion

Petal canvas and dust disabled. Flame sprites freeze (static opacity). Short non-rotating door transition from Phase 04C retained.

## Lab controls

`/dev/entrance-lab` atmosphere panel: toggles, quality, flame anchors, petal count readout, reduced-motion preview, audio probe status, door scrubber.

## Adding a flame anchor

1. Inspect master at 900×1600 for the wick tip.  
2. Add entry to `flameAnchors` with normalized x/y, size, opacity, blend.  
3. Verify in lab with anchor visualization — avoid opaque double flames.
