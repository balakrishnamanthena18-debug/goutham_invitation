# Animation architecture — Illustrated V2C Stage B repair

## Principle

Approved JPG plates remain **still artworks** (L0). Life comes from:

- restrained camera (scale/drift on the plate only)
- independent transparent overlays
- particle systems
- typography choreography

No limb/face transforms on the couple plate. No photographic fire pasted on illustrated art.

## Layers

| Layer | Role | Implementation |
| --- | --- | --- |
| L0 | Main illustrated background | `RoyalSceneShell` media + camera preset |
| L1 | Atmosphere | `SceneAtmosphere` |
| L2 | Ornaments | `GarlandSway`, `DeepamFlames` |
| L3/L4 | Particles | `IllustratedPetals`, `TalambraluRice`, `EmberDrift` |
| L5 | Typography / UI | scene children |
| L6 | Nav / audio | existing entrance + venue controls |

## Motion presets

Configured in `src/config/illustrated-motion.ts` and applied per scene in `RoyalV2Journey`.

Demo-rich scenes: **Couple Reveal (`romantic`)** and **Talambralu (`celebration` + canvas rice)**.

## Overlay assets (verified alpha)

See `OVERLAY-MANIFEST.md`.
