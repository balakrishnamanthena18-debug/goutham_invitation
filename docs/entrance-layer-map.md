# Entrance Layer Map — Phase 04C

## Back → front (production homepage)

| # | Layer | Registry / source | Notes |
| --- | --- | --- | --- |
| 1 | Inner mandap | `entrance.innerMandap` | Crossfades in during camera enter |
| 2 | Open doorway aperture | `entrance.emptyDoorway` | Always under doors; corridor reveal |
| 3 | Left door leaf | `entrance.leftDoor` | CSS 3D `rotateY`, hinge origin left |
| 4 | Right door leaf | `entrance.rightDoor` | CSS 3D `rotateY`, hinge origin right |
| 5 | Architecture frame | `entrance.doorFrame` | Stationary; occludes door edges |
| 6 | Readability veil | CSS | Fades with typography; outside camera zoom |
| 7 | Typography / welcome | HTML | GSAP opacity (not Motion on doors) |
| 8 | Controls | HTML | Open / Replay / Skip |

Atmosphere (Phase 04D, inside camera wrapper after frame):

| Effect | Source | Notes |
| --- | --- | --- |
| Ambient illumination | CSS | Phase-driven soft-light |
| Golden dust | Canvas | Optional / quality-gated |
| Deepam flame overlays | `effects.transparentFlame` | 4 wick anchors, soft-light |
| Petal field | `effects.petal01–21` | Ambient + ceremonial shower |

Open angles (inward): left **+84°**, right **−84°**.

Camera (04E): scale **1.2**, yPercent **−3**. Timeline ~**3.8s**.

Phase 05 handoff: `GrandEntrance` `onComplete` + `#entrance-integration-boundary` + `wedding:entrance-complete` (see `docs/entrance-integration-contract.md`).

## Closed composite policy

Interactive closed state = `emptyDoorway` + doors + `doorFrame` (shared crop/registration).

Do **not** leave `entrance.primaryBackground` (baked closed doors) visible behind animated leaves.

Master closed reconstruction (frame + doors) mean RGB diff vs original remains **0** (Phase 04A.1).

## Geometry

| Landmark | Value |
| --- | --- |
| Door box | `0.2699, 0.2195, 0.458 × 0.5472` |
| Seam X | `0.4835` |
| Left hinge | `(0.2699, 0.4931)` → origin `26.99% 49.31%` |
| Right hinge | `(0.7279, 0.4931)` → origin `72.79% 49.31%` |
| Open angles | Left `-84°` · Right `+84°` |
| Perspective | `1600px` · origin `50% 46%` |

Source: `src/config/entrance-geometry.json` + `src/config/entrance-animation.ts`
