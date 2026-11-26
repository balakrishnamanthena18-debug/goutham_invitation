# Premium Redesign — Design System

**Edition:** Royal Telugu Wedding — Cinematic Heritage  
**Scope today:** tokens + three prototypes under `.premium-heritage`  
**Production tokens:** unchanged until approval  

## Palette

| Name | Hex | Role |
| --- | --- | --- |
| Royal Kumkum | `#591C26` | Light-scene headings, ceremonial accents, primary button fill |
| Deep Espresso | `#251510` | Dark environments, desktop shell |
| Silk Ivory | `#F7EBD5` | Light invitation surfaces |
| Antique Gold | `#C5A064` | Ornaments, rules, borders |
| Sandalwood Brown | `#4B3022` | Readable supporting text on light |
| Mango Leaf Green | `#4D5B35` | Sparse traditional accent |
| Champagne Highlight | `#E4C68F` | Dark-scene numerals & highlights |

## Semantic tokens (`.premium-heritage`)

| Token | Light scene | Dark scene |
| --- | --- | --- |
| Background | `--ph-bg-light` ivory | `--ph-bg-dark` / `--ph-bg-dark-rich` |
| Heading | `--ph-heading-light` kumkum | `--ph-heading-dark` ivory |
| Body | `--ph-body-light` sandalwood | `--ph-body-dark` ivory↔champagne |
| Muted | sandalwood ~78% | champagne ~72% |
| Ornament / accent | gold / champagne | gold / champagne |
| Button | kumkum fill · ivory label | ghost: champagne border on dark |

**Rule:** never apply kumkum body/numerals on espresso. Never apply ivory body on ivory.

## Typography

| Role | Font | Size (mobile → up) |
| --- | --- | --- |
| Couple names | Great Vibes | `--ph-type-couple` ~44–60px |
| Editorial headings | Cormorant Garamond | `--ph-type-hero` / `--ph-type-section` ~28–38px |
| Telugu | Noto Serif Telugu | `--ph-type-telugu` ~22–28px |
| Body | Libre Baskerville | `--ph-type-body` ~15–17px |
| Family parents | Libre Baskerville | `--ph-type-family` ~18–20px |
| Captions / eyebrows | Display/Body | 11–12px |
| Countdown numerals | Cormorant | `--ph-type-numeral` champagne on dark |

Great Vibes is reserved for couple names and monogram letters only.

## Stage architecture

- One authoritative stage: `--ph-stage` = `min(100%, 26.5rem)` mobile; `min(42rem, 92vw)` desktop
- Persistent espresso shell behind the stage (not re-skinned per chapter)
- Full-bleed mobile plates; desktop stage casts a soft gold-edged shadow
- Content-driven height; plate + **color-matched continuation** (no grey gaps)

## Background strategy

1. Photographic plate (`object-fit: cover`, natural position)
2. Soft localized readability radial (content zone only)
3. Intentional ivory/espresso continuation where content exceeds photo
4. Foreground ornaments sparingly — one rule motif, not repeated frames everywhere

## Interaction tokens

- Primary: kumkum fill, gold-tinged border, ivory label
- Ghost (on dark): transparent + champagne border
- Focus: 2px gold ring, 3px offset
- Buttons feel like stationery — no pill SaaS shapes

## Implementation file

`src/styles/premium-heritage.css` — imported only by the preview studio.
