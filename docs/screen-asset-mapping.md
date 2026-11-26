# Screen–Asset Mapping (Phase 02)

Visual inspection of `references/` informed mapping. Production IDs live in `src/config/asset-registry-data.json`.

**Rule:** Reference demo names/venues/people are never used as content. Decorative plates only.

## Screen 01 — Grand entrance

| Role | Asset ID | Source | Notes |
| --- | --- | --- | --- |
| Primary background | `entrance.primaryBackground` | Ornate Indian Temple Wedding Entrance.png | Closed doors, red drapes, banana leaves, baked lamps — strongest match to ref screen-01 |
| Alternate gate | `entrance.alternateGate` | Ornate Indian Palace Temple Gate.png | Clearer carvings; fewer curtains |
| Open-state plate | `entrance.openArchitecture` | Ornate Indian Wedding Temple Entrance.png | Doors already open — reveal/atmosphere only |
| Curtains overlay | `entrance.curtains` | Ornate Red Velvet Theater Curtain Frame.png | Black-keyed |
| Toran / garland | `entrance.toranGarland`, `rituals.toran` | Garland + marigold/jasmine toran | Avoid duplicating baked garlands on primary BG |
| Lamps | `entrance.hangingLamps`, `entrance.standingDeepam` | Symmetrical hanging + standing peacock | Prefer overlays when BG lamps already present |
| Foliage / bokeh | `entrance.bananaBorder`, `entrance.diyaBokeh` | Optional accents | |
| Provisional doors | `entrance.leftDoor`, `entrance.rightDoor` | Crops from primary entrance | Rectangular provisional — see `missing-door-assets.md` |

**Baked into primary BG (do not stack duplicates):** red curtains, floor deepams, hanging lamps, floral toran, banana leaves, petals.

## Screen 02 — Divine blessings (Phase 05 — production selection)

| Role | Asset ID | Source | Notes |
| --- | --- | --- | --- |
| **Background (selected)** | `blessings.background` | Ornate Temple Wedding Mandap in Golden Light.png | Open arch + god rays; production BlessingScene |
| **Ganesha (selected)** | `blessings.ganesha` | Ornate Golden Ganesha with Oil Lamps.png | keyed-black; lamps + floral base **baked in** — do not stack flame sprites |
| Soft leaf wash (selected) | `blessings.botanicalShadow` | Sunlit Botanical Shadow Overlay.png | Multiply overlay, low opacity |
| Divider (component) | `GoldDivider` / optional `blessings.goldDividers` | Ornamental gold | Lotus variant in WeddingAnnouncement |
| Alternate arch (unused) | `blessings.archwayDiyas` | Ornate Indian Temple Archway with Diyas.png | Lab exploration only |
| Extra lamp (unused) | `blessings.peacockLamp` | Ornate Golden Peacock Oil Lamp.png | Avoid — duplicate of baked lamps |

## Screens 03 & 04 — Date reveal (Phase 06 — production selection)

Shared scene; interaction state differs in UI (scratch vs revealed date).

| Role | Asset ID | Source | Notes |
| --- | --- | --- | --- |
| **Background (selected)** | `dateReveal.background` | Golden Temple Courtyard with Brass Lamps.png | Cream wall, red drape, lamps baked in |
| **Frame (selected)** | `dateReveal.frame` | Ornate Gold Indian Wedding Frame.png | Placed under aperture content |
| Shadow wash | `blessings.botanicalShadow` | Sunlit Botanical Shadow Overlay.png | Soft multiply |
| Alternate BG (unused) | `dateReveal.alternateCourtyard` | Sunlit Indian Wedding Courtyard Decor.png | Lab optional |
| Alternate frame (unused) | `dateReveal.ivoryFrame` | Elegant Ivory Gold Floral Wedding Frame.png | |
| Corners (optional) | `dateReveal.floralCorners` | Floral corner border | Not required for v1 |
| Scratch foil | Canvas procedural | — | Antique-gold gradient + grain |

## Screen 05 — Family introduction (Phase 07 — production selection)

| Role | Asset ID | Source | Notes |
| --- | --- | --- | --- |
| **Background (selected)** | `family.background` | Golden Temple Wedding Invitation Background.png | Typography-first ivory plate |
| **Portrait frame (selected)** | `dateReveal.frame` | Ornate Gold Indian Wedding Frame.png | Shared groom + bride; portrait aperture |
| Shadow wash | `blessings.botanicalShadow` | Sunlit Botanical Shadow Overlay.png | Soft multiply at base |
| Dividers | `GoldDivider` lotus | Component SVG | |
| Unused landscape frame | `dateReveal.ivoryFrame` | Elegant Ivory Gold Floral Wedding Frame.png | ~1.5 aspect — not for portrait box |
| Unused border | `family.transparentBorder` | Elegant Indian Wedding Border… | Avoid stacking |

## Screen 06 — Sacred beginning (Phase 08 — production selection)

| Role | Asset ID | Source | Notes |
| --- | --- | --- | --- |
| **Background (selected)** | `rituals.mandapLamps` | Ornate Indian Wedding Mandap with Golden Lamps.png | Full plate — kalasam pots, deepams, garlands baked in |
| Shadow wash | `blessings.botanicalShadow` | Sunlit Botanical Shadow Overlay.png | Soft multiply |
| Lamp atmosphere | CSS `.sacred-lamp-glow` | — | No flame sprites |
| Lab preview only | `rituals.talambraluBowl`, `rituals.toran` | Isolated cutouts | Do not stack on production plate |
| Alternate (unused) | `sacred.background`, `sacred.burgundyMandap` | Burgundy invitation atmospheres | Letter-card direction; not selected |
| Unused overlay | `sacred.maroonArch`, `sacred.glitterWave` | — | Avoid clutter |

No unrelated people portraits assigned.

## Wedding traditions (Phase 09 — production selection)

| Ritual | Role | Asset ID | Notes |
| --- | --- | --- | --- |
| Jeelakarra Bellam | Main artwork | `rituals.jeelakarraBellam` | Brass tray + betel + cumin/jaggery |
| Mangalya Dharana | Symbolic frame | `dateReveal.frame` | No authentic mangalyam photo — మా monogram |
| Mangalya Dharana | Soft bg | `sacred.burgundyMandap` | Washed under symbolic artwork |
| Talambralu | Main artwork | `rituals.talambraluBowl` | Brass bowl + turmeric rice + flowers |
| Talambralu | Effect | Procedural canvas grains | Not petal/confetti sprites |
| Saptapadi | Main artwork | `rituals.mandapLamps` | Mandap plate; no fake homam fire |
| Shared | Shadow | `blessings.botanicalShadow` | Soft multiply wash |

### Ritual registry (available, not all stacked)

| Role | Asset ID | Visual meaning (inspected) |
| --- | --- | --- |
| `rituals.jeelakarraBellam` | Festive Brass Tray Ritual Offerings.png | Betel leaves + cumin/jaggery mounds — Jeelakarra Bellam style |
| `rituals.talambraluBowl` | Ornate Brass Bowl with Floral Rice Offering.png | Floral rice bowl — Talambralu |
| `rituals.toran` | Vibrant Marigold and Jasmine Toran.png | Toran — unused in Phase 09 scenes |
| `rituals.bellChandelier` | Ornate Antique Brass Temple Bell Chandelier.png | Temple bells — unused |
| `rituals.mandapLamps` | Ornate Indian Wedding Mandap with Golden Lamps.png | Mandap / Saptapadi |

## Screens 07 & 08 — Venue

| Role | Asset ID | Notes |
| --- | --- | --- |
| Background | `venue.background` | Archway atmosphere |
| Frames | `venue.infoCard`, `venue.goldTrimFrame`, `venue.archBorder`, `venue.jasmineCorner` | Live HTML later |
| Map frame | `venue.mapFrameDecorative` | **Decoration only — never navigation** |

## Screen 09 — RSVP

| Role | Asset ID | Notes |
| --- | --- | --- |
| Panel | `rsvp.panel` | Decorative |
| Card art | `rsvp.cardDecorative` | Contains fake form UI — **not** the functional form |
| Tassels / accents | `rsvp.tasselGarlands`, glitter/burgundy shared | |

## Screen 10 — Finale

| Role | Asset ID | Notes |
| --- | --- | --- |
| Background | `finale.background` | Luxury mandap burgundy |
| Portrait frame | `finale.portraitFrame` | Reserved for real couple photo later |
| Accents | curtains / glitter / burgundy shared | |

## Flame anchors (approximate, normalized)

Recorded for later animation — not implemented in Phase 02:

- `entrance.hangingLamps`: left ~`(0.22, 0.42)`, right ~`(0.78, 0.42)`
- `entrance.standingDeepam`: `(0.50, 0.22)`
- `blessings.ganesha`: left lamp `(0.18, 0.72)`, right `(0.82, 0.72)`
- `blessings.peacockLamp`: `(0.50, 0.28)`
