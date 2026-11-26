# Entrance Final QA Report — Phase 04E

**Date:** 2026-11-25  
**Environment:** Cursor IDE browser + CDP (Chromium). Not a physical iPhone/Android lab.

## Visual

| Check | Result |
| --- | --- |
| Closed composition | Premium temple stage; GM monogram; ivory copy; ivory CTA |
| Typography | Great Vibes names; Cormorant editorial; localized readability (lightened panel) |
| Inward doors | L **+84°** / R **−84°**; free-edge Z negative |
| Hinges | 26.99% / 72.79% @ 49.31% |
| Interior reveal | Aperture corridor under leaves |
| Camera | Scale **1.2**, yPercent **−3**; ~3.8s timeline |
| Flames | 4 soft-light anchors |
| Petals | Ambient 8 / shower 20 (standard) |
| Dust | Softened opacity 0.16 |

## Performance (CDP rAF sampling, 390×844 emulation)

| Window | Samples | Avg frame | Approx FPS | >22ms frames |
| --- | --- | --- | --- | --- |
| Closed ambience | 71 | 16.67ms | ~60 | 0 |
| Door opening + reveal | 115 | 16.67ms | ~60 | 0 |
| Entering (camera) | 67 | 16.67ms | ~60 | 0 |
| Whole active sequence | 269 | 16.67ms | ~60 | 0 |
| Entered ambience | 71 | 16.68ms | ~60 | 0 |

Note: An earlier non-phase-gated camera sample showed ~31 FPS; phase-gated remeasure was ~60. Report the phase-gated figures.

## Replay

Five consecutive replay → open cycles: each restored Open button and `data-phase=closed` before re-opening; final state `entered`. No audio control (files missing).

## Accessibility

- Open / Skip / Replay keyboard-reachable
- Focus moves to Replay on enter; back to Open after replay
- Reduced-motion: short transition; petals/dust disabled in code paths
- Hydration: fixed `useReducedMotion` attribute mismatch on integration sentinel; effects deferred until mount

## Responsive

Captured: 390×844, 430×932, 1440×900. Additional listed sizes not individually screenshotted; layout uses fluid stage (`100dvh` / portrait desktop max-width). **Limitation:** no real-device Safari/Chrome mobile testing in this session.

## Audio

All MP3s missing — invitation opens silently; no mute toggle shown.

## Diagnostics

`docs/diagnostics/phase-04e/`
