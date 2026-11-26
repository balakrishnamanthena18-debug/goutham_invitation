# Animation Layer List (L0–L15 mapping)

| Layer | Responsibility | Implementation |
|------:|----------------|----------------|
| L0 | Architectural depth / open doorway | `entrance.emptyDoorway` |
| L1 | Distant mandap enrichment | `CorridorEnhancement` (active when opening) |
| L2 | Temple arch / pillars | `entrance.doorFrame` |
| L3 | Double wooden door leaves | CSS 3D `rotateY` via GSAP (`useEntranceSequence`) |
| L4 | Jasmine / marigold garlands | `LivingTempleLife` overlays (`rituals.toran`, `entrance.toranGarland`, jasmine corners) |
| L5 | Mango / banana foliage | Banana border overlays L/R |
| L6 | Hanging brass bells | `rituals.bellChandelier` pendulum L/R |
| L7 | Brass Deepams | Baked stands + flame anchors |
| L8 | Individual lamp flames | `DeepamFlames` / `FlameSprite` |
| L9 | Silk curtains | `entrance.curtains` fabric sway L/R |
| L10 | Floor Muggu + floor petals | SVG muggu reveal + corridor floor petals |
| L11 | Atmospheric light / dust | `AmbientLighting` + `GoldenDust` + light breath |
| L12 | Floating petals | `FlowerPetalField` |
| L13 | Invitation typography | `EntranceTypography` |
| L14 | Interactive button | `EntranceControls` ceremonial shimmer |
| L15 | Camera / handoff | Idle GSAP breath + door dolly + Illustrated Ganesha handoff |

## Idle vs interaction

- **Idle (closed):** L4–L12 gently alive; subtle camera breath; muggu draws once.
- **On open:** Typography/readability fade → inward doors → corridor enrich → camera enter → Illustrated V2C Sacred Ganesha dissolve.
