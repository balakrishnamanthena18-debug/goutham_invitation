# Phase B — Asset Generation Inventory

**Generator:** Cursor `GenerateImage` (confirmed available)  
**Art direction reference:** `docs/diagnostics/royal-v2/references/REF-A-preferred-visual.jpeg`  
**Destination root:** `public/wedding/royal-v2/`  
**Production registry:** **not updated** (Gate 2 — storyboard approval required first)

---

## Capability notes

| Item | Status |
| --- | --- |
| Image generation | Working |
| Native transparent PNG from generator | **No** — tool returns JPG |
| Soft-key cutouts for white-backed subjects | Partial (usable for arch, Ganesha, deepams, toranam, bells) |
| Authentic Mangalyam alpha | **Yes** — user-supplied PNG |
| rembg refinement | Attempted; process hung on model download — deferred |

---

## Asset map (22 requested + helpers)

| # | Requested filename | Stored path | Source | Alpha | Scene |
| --- | --- | --- | --- | --- | --- |
| 01 | royal-temple-arch.png | `architecture/royal-temple-arch.jpg` + `cutouts/…png` | GenerateImage + soft-key | Soft-key | Framing / layers |
| 01b | alpha candidate | `architecture/royal-temple-arch-alpha-candidate.png` | Downloads (real RGBA) | True | Optional arch |
| 02 | golden-temple-courtyard.png | `backgrounds/golden-temple-courtyard.jpg` | GenerateImage | N/A (full-bleed) | Depth / alternate |
| 03 | ganesha-sanctum-background.png | `backgrounds/ganesha-sanctum-background.jpg` | GenerateImage | N/A | Sacred layers |
| 03b | sacred integrated | `backgrounds/sacred-blessings-integrated.jpg` | GenerateImage | N/A | **Sacred storyboard** |
| 04 | golden-ganesha-idol.png | `deities/golden-ganesha-idol.jpg` + cutout | GenerateImage + soft-key | Soft-key | Sacred compose |
| 05 | family-invitation-background.png | `backgrounds/family-invitation-background.jpg` | GenerateImage | N/A | Family |
| 06 | couple-walking-toward-temple.png | `couples/couple-walking-toward-temple.jpg` | GenerateImage | Soft-key weak | Finale |
| 07 | couple-reveal-mandap.png | `backgrounds/couple-reveal-mandap.jpg` | GenerateImage | N/A | Couple Reveal |
| 08 | traditional-telugu-couple.png | `couples/traditional-telugu-couple.jpg` | GenerateImage | Soft-key weak | Couple Reveal |
| 09 | jeelakarra-bellam-ceremony.png | `rituals/jeelakarra-bellam-ceremony.jpg` | GenerateImage | N/A | Ritual |
| 10 | mangalyadharana-ceremony.png | `rituals/mangalyadharana-ceremony.jpg` | GenerateImage | N/A | Ritual |
| 11 | traditional-gold-mangalyam.png | `ceremonial/traditional-gold-mangalyam.png` | **User-supplied authentic** | **True** | Mangalyadharana |
| 12 | talambralu-ceremony.png | `rituals/talambralu-ceremony.jpg` | GenerateImage | N/A | Ritual |
| 13 | homam-ceremony.png | `rituals/homam-ceremony.jpg` | GenerateImage | N/A | Ritual |
| 14 | saptapadi-ceremony.png | `rituals/saptapadi-ceremony.jpg` | GenerateImage | N/A | Ritual |
| 15 | date-muhurtham-background.png | `backgrounds/date-muhurtham-background.jpg` | GenerateImage | N/A | Date |
| 16 | grand-finale-venue.png | `backgrounds/grand-finale-venue.jpg` | GenerateImage | N/A | Finale |
| 17 | wedding-floral-foreground.png | `florals/…` + cutout | GenerateImage | Soft-key | Layering |
| 18 | traditional-brass-deepams.png | `ceremonial/…` + cutout | GenerateImage | Soft-key | Layering |
| 19 | wedding-flower-petals.png | `particles/…` | GenerateImage | Soft-key weak | Particles |
| 20 | traditional-telugu-muggu.png | `ceremonial/traditional-telugu-muggu.jpg` | GenerateImage | Needs dark-key | Floor |
| 21 | mamidi-toranam.png | `florals/…` + cutout | GenerateImage | Soft-key | Decor |
| 22 | traditional-brass-temple-bells.png | `ceremonial/…` + cutout | GenerateImage | Soft-key | Decor |

Machine-readable: `reports/asset-inventory.json`

---

## Spelling / facts used in storyboard text

- Bride: **Madhuri** (matches REF-B + `weddingConfig`)
- Date / Sumuhurtham / Lagnam / Venue / hosts — from verified config only
