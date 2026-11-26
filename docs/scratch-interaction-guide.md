# Scratch Interaction Guide

## Surface

- Ornamental frame: `dateReveal.frame` (under content so baked center fill cannot wash typography)
- Scratch aperture: CSS gold fallback + Canvas foil (`paintGoldFoil`)
- Foil labels: “Reveal our date” / “SCRATCH GENTLY” until progress ≥ ~8%

## Pointer model

1. `pointerdown` → `setPointerCapture` → start stroke  
2. `pointermove` → interpolate line segments (`destination-out`, round brush)  
3. `pointerup` / `pointercancel` / `lostpointercapture` → end stroke  

Brush radius: `dateRevealConfig.scratch.brushRadiusCss` (22 CSS px).

## Coverage

`sampleErasedRatio` reads alpha on a stepped grid (`sampleStep: 4`, scaled by DPR). Threshold **0.6**. Measurement is rAF-throttled — not every pointer event.

## Completion

Once only per lifecycle:

1. Stop input  
2. Fade foil (~500ms; shorter if reduced motion)  
3. Persist session key  
4. Dispatch `wedding:date-revealed`  
5. Petal burst (skipped for reduced motion)  
6. Parent enables countdown visibility  

## Touch vs scroll

`touch-action: none` applies **only** to the canvas. Document scrolling remains available outside the plaque.

## Accessibility

- Visible **Reveal date** button (keyboard / SR / touch)
- Date HTML always in DOM under foil
- Live region announces completion once
- Reduced motion: short opacity fade, no petal burst

## Persistence

- Key: `gm-wedding-date-revealed-v1`
- Restore on load within the same session
- Lab **Reset scratch** clears storage and repaints foil
- Entrance replay does **not** clear a revealed date
