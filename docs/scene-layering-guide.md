# Scene Layering Guide

Use the shared stack from `src/config/layers.ts` instead of ad-hoc z-index values.

## Layer order (bottom → top)

| Name | z-index | Purpose |
| --- | --- | --- |
| `baseBackground` | 0 | Flat color / atmosphere fill |
| `ambientIllumination` | 1 | Warm light / sunlight washes |
| `architecturalBackground` | 2 | Mandap / courtyard photography |
| `distantDecoration` | 3 | Far floral / botanical shadows |
| `mainSubject` | 4 | Primary photographic subject |
| `architecturalForeground` | 5 | Door frames, pillars in front |
| `curtains` | 6 | Silk curtain layers |
| `floralGarlands` | 7 | Toran, jasmine, marigold |
| `brassLamps` | 8 | Deepams (skip if baked into subject) |
| `ambientEffects` | 9 | Soft particles / flame glow (later) |
| `readabilityOverlay` | 10 | Gradient / vignette for text |
| `mainContent` | 20 | Headings, copy, forms |
| `interactiveControls` | 30 | Buttons, scratch, CTAs |
| `floatingUtilities` | 40 | Audio, language, skip |
| `modalAccessibility` | 50 | Dialogs, a11y overlays |

Helper: `layerStyle("mainContent")` → `{ zIndex: 20 }`.

## Consumption rules

1. Wrap scenes in `CinematicSection` with optional decorative children positioned via `DecorativeLayer`.
2. Backgrounds go through `SceneBackground` (registry + responsive variants).
3. Decorative images: `pointer-events: none` unless genuinely interactive.
4. Never place décor above `interactiveControls` or covering readable text.
5. Prefer isolated stacking contexts on the section root (`isolation: isolate`) rather than global fixed full-screen layers.
6. Do not invent duplicate lamps over Ganesha artwork that already includes lamps.
7. Door entrance layers remain blocked until edge-accurate assets land (see `docs/missing-door-assets.md`).

## Atmosphere utilities

CSS treatments in `globals.css` / component props:

- Warm ambient / natural sunlight  
- Soft vignette  
- Gentle radial illumination  
- Silk ivory vs burgundy cinematic vs dark portrait overlays  

Prefer lighting already present in the optimized masters; add overlays only for readability.
