# Grand Entrance — Asset Manifest

## Architecture / doors (preserved)

| Role | Asset ID | Path |
|------|----------|------|
| Left door | `entrance.leftDoor` | `/assets/backgrounds/entrance/door-left.webp` |
| Right door | `entrance.rightDoor` | `/assets/backgrounds/entrance/door-right.webp` |
| Frame | `entrance.doorFrame` | door-frame extract |
| Open doorway | `entrance.emptyDoorway` | open-doorway-aperture |
| Inner mandap | `entrance.innerMandap` | inner mandap plate |

## Independent living overlays

| Layer | Asset ID | Motion |
|-------|----------|--------|
| Toran | `rituals.toran` | Top pendulum sway |
| Marigold / floral display | `entrance.toranGarland` | Secondary sway |
| Jasmine corners | `venue.jasmineCorner` | L/R phase-offset sway |
| Banana foliage | `entrance.bananaBorder` | Leaf bend + skew |
| Silk curtains | `entrance.curtains` | Fabric skew from top |
| Brass bells | `rituals.bellChandelier` | Pendulum from chain top |
| Flames | `effects.transparentFlame` | Existing wick flicker |
| Petals | `effects.petal01`–`21` | Existing particle field |
| Muggu | SVG (CSS stroke reveal) | Floor perspective |
| Handoff Sacred | Illustrated V2C `01-sacred-ganesha.jpg` | Style bridge |

## Limitation

Garlands, curtains, and lamps also exist as **baked pixels** on the frame plate. Overlays add visible independent motion; they do not cut those baked ornaments free.
