# Phase 02 — Advanced Asset Audit, Optimization, Mapping & Visual Validation

**Status:** Complete  
**Date:** 2026-11-25  
**Workspace:** `/Users/balakrishna/goutham_maduri_wedding`

## Objective

Build a reusable asset pipeline: audit every source image, optimize selected production derivatives, map screens, register typed assets, and expose a development-only visual gallery. Final invitation screens were **not** implemented.

## Distinction: automated vs visual inspection

| Kind | What it covers |
| --- | --- |
| Automated (Sharp) | Dimensions, format, channels, alpha statistics, SHA-256, duplicates, file sizes, decode checks |
| Visual (human/agent image read) | Screen suitability, baked-in vs overlay decorations, Ganesha composition, ritual meaning, door seam feasibility, RSVP fake-form artwork |

Automated transparency classification does **not** equal visual verification. Black-studio plates may still need keying even when PNG alpha exists.

## Pipeline commands

```bash
npm run assets:audit      # docs/asset-audit.json + inventory + duplicates
npm run assets:optimize   # public/assets/** + optimization report + registry JSON
npm run assets:validate   # path/dimension/decode checks
```

## Measured results

| Metric | Value |
| --- | --- |
| Source PNGs | 47 (all preserved) |
| Unique (SHA-256) | 42 |
| Exact duplicate groups | 5 |
| Reference JPGs | 10 (preserved, not published) |
| Automated genuine transparent | 31 |
| Fully opaque | 15 |
| Semi-transparent effects | 1 |
| Total original source bytes | 98,213,882 (~93.7 MB) |
| Optimized masters | 44 |
| Responsive variants | 105 |
| Public asset files | 149 |
| Public assets total bytes | ~24.5 MB (masters + variants) |
| Master-only original bytes (sources used) | 95,561,211 |
| Master optimized bytes | 10,845,738 (~88.7% reduction vs those sources) |
| Registry entries | 51 (42 ready, 2 provisional doors, 7 missing slots) |

## Door-layer status

- **Feasibility:** Partial / provisional only  
- Provisional crops: `entrance.leftDoor`, `entrance.rightDoor`  
- Full cinematic inward open requires dedicated masked leaves + frame + inner mandap — documented in `docs/missing-door-assets.md`

## Gallery

- Dev URL: http://localhost:3000/dev/assets  
- Production: blocked via `src/middleware.ts` (404) + page-level `notFound()` when `NODE_ENV=production`

## Validation

| Check | Result |
| --- | --- |
| `assets:validate` | Pass |
| `lint` | Pass (after unused-arg fix) |
| `typecheck` | Pass |
| `build` | Pass |

## Key documents

- `docs/asset-inventory.md`
- `docs/asset-audit.json`
- `docs/duplicate-assets.md`
- `docs/screen-asset-mapping.md`
- `docs/asset-optimization-report.md`
- `docs/missing-assets.md`
- `docs/missing-door-assets.md`
- `docs/asset-pipeline-manifest.json`
