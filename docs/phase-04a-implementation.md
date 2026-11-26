# Phase 04A Implementation — Temple Entrance Asset Preparation

**Status:** Complete  
**Date:** 2026-11-25  
**Scope:** Select entrance plate, measure door geometry, specify missing layers, entrance lab. **No** production door animation.

## Selected entrance

`Ornate Indian Temple Wedding Entrance.png` → `entrance.primaryBackground`

## Deliverables

| Item | Path / URL |
| --- | --- |
| Geometry JSON | `src/config/entrance-geometry.json` |
| Annotated preview | `public/assets/diagnostics/entrance-door-geometry.webp` |
| Overlay SVG | `public/assets/diagnostics/entrance-door-geometry-overlay.svg` |
| Lab config | `src/config/entrance-lab.ts` |
| Lab UI | `src/components/dev/EntranceLab.tsx` |
| Lab route | `/dev/entrance-lab` (404 in production) |
| Spec docs | `docs/entrance-asset-specification.md`, `docs/entrance-layer-map.md`, `docs/missing-door-assets.md` |

## Findings

- Provisional door crops **unsuitable** for final CSS 3D.
- Required: masked left/right doors, stationary frame, matching empty doorway, matching inner mandap — all from the **same** selected plate.
- Flame / petal files **not** in workspace — pending manual import.
- Open-door plate and mandap mood plate are supporting references only (different camera / beige void).

## Explicitly not done

- Final entrance React scene  
- CSS 3D door animation  
- Petal / flame motion  
- Music / Supabase / deploy  

## Validation

| Check | Result |
| --- | --- |
| `npm run assets:validate` | Pass |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass |
| Dev `/dev/entrance-lab` | 200 |
| Prod `/dev/entrance-lab` | 404 |
| Source PNGs | 47 preserved |
| References | 10 preserved |
