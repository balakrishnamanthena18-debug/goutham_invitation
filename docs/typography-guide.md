# Typography Guide

Stationery-led typography for the Telugu wedding invitation. Avoid corporate sans stacks for primary wedding content.

## Font loading

Method: `next/font/google` in `src/lib/fonts.ts`. CSS variables are applied on `<html>` (not only `<body>`) so Tailwind `@theme` font tokens that resolve on `:root` can see `--font-great-vibes` etc.

| Role | Family | next/font variable | Weights |
| --- | --- | --- | --- |
| Couple names / monogram script | Great Vibes | `--font-great-vibes` | 400 |
| Headings / eyebrows | Cormorant Garamond | `--font-cormorant` | 400–700 |
| Body / editorial / forms | Libre Baskerville | `--font-libre` | 400, 700 (+ italic) |
| Telugu | Noto Serif Telugu | `--font-noto-telugu` | 400–700 |

`display: "swap"` on all faces. Theme stacks (`--font-script` / `--font-display` / `--font-body` / `--font-telugu`) are registered with a non-inline `@theme` block so custom `.type-*` classes can use them.

## Semantic classes

Defined in `src/app/globals.css` and mirrored by components:

| Class / role | Usage | Scale token |
| --- | --- | --- |
| `.type-monogram` / WeddingMonogram | GM mark | — |
| `.type-couple` | Bride & groom names | `--type-couple` ≈ 48–76px |
| `.type-hero` | Hero heading | `--type-hero` ≈ 36–52px |
| `.type-section` | Section heading | `--type-section` ≈ 28–40px |
| `.type-editorial` | Editorial heading | `--type-editorial` ≈ 24–34px |
| `.type-ceremony` | Ceremony title | section range |
| `.type-eyebrow` | Small uppercase labels | `--type-eyebrow` ≈ 10–12px |
| `.type-body` | Paragraphs | `--type-body` ≈ 15–17px |
| `.type-romantic` | Italic romantic line | body-ish |
| `.type-telugu-heading` / `.type-telugu` | Telugu heading / devotion | `--type-telugu` ≈ 17–21px |
| `.type-date` | Large date numeral | `--type-date` ≈ 64–96px |
| `.type-calendar` | Calendar label | eyebrow / caption |
| `.type-form` / `.type-button` / `.type-caption` | Forms, buttons, captions | ≥16px forms |

Sizing uses `clamp()` — prefer tokens over hard pixel sizes.

## Telugu rules

- Always set `lang="te"` (see `TeluguText`)
- Generous line-height (`--leading-telugu` ≈ 1.85) so vowel marks are not clipped
- Do **not** apply wide letter-spacing to Telugu
- Do not invent or auto-translate wedding-specific names

## Sample copy (design studio)

- Goutham & Maduri  
- శుభ వివాహం  
- శ్రీ గణేశాయ నమః  
- 04 December 2026  

## Accessibility

- Sufficient contrast: Rosewood / Dark Gold on ivory; Silk Ivory on burgundy/plum  
- Focus rings use `--focus-ring` (Dark Gold)  
- Do not clip calligraphic ascenders/descenders (`overflow: visible` on script roles)
