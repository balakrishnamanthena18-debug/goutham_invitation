# Design System — Goutham & Maduri Wedding Invitation

Phase 03 visual foundation. Every invitation screen must follow these tokens and components.

## Color palette

### Primary

| Token | HEX | Role |
| --- | --- | --- |
| Royal Kumkum | `#651E2C` | Primary actions, ceremonial accent |
| Deep Burgundy | `#3B101C` | Dark sections, hover, emotional beats |
| Antique Gold | `#C3A064` | Ornaments, dividers, accents |
| Silk Ivory | `#F5EBD6` | Page / light section background |
| Champagne | `#E8D6B5` | Soft transitional surfaces |
| Rosewood | `#492718` | Primary text on light |
| Mango Green | `#34452C` | Botanical / leaf accents |
| Royal Plum | `#24141F` | Finale / darkest atmosphere |

### Supporting

Soft Ivory `#FCF7EE` · Dark Gold `#96713C` · Muted Brown `#795C3C` · Warm Sand `#D7C2A1` · Deep Charcoal `#211817` · Pale Gold `#E6D1A3`

### Semantic CSS variables

Defined in `src/app/globals.css`:

- Backgrounds: `--bg-page`, `--bg-section-light`, `--bg-section-champagne`, `--bg-section-dark`, `--bg-section-finale`
- Text: `--text-primary`, `--text-secondary`, `--text-muted`, `--text-on-dark`, `--text-on-dark-muted`, `--text-accent-gold`
- Chrome: `--ornament-gold`, `--border-decorative`, `--action-primary`, `--action-primary-hover`, `--focus-ring`, `--state-success`, `--state-error`

**Primary combination:** Silk Ivory + Royal Kumkum + Antique Gold.  
**Reserve** Deep Burgundy and Royal Plum for emotional transitions and the finale.

**Contrast:** Prefer Dark Gold (`#96713C`) or Rosewood for small body text on ivory. Do not use Antique Gold as small body text without verifying contrast.

## Typography

See `docs/typography-guide.md`. Fonts load via `next/font` in `src/lib/fonts.ts`.

## Spacing & layout

- Content padding: `--pad-content` (clamp)
- Section / heading / ornament / form / button gaps via CSS tokens
- Containers: narrow `26rem`, readable `36rem`, wide `48rem`
- Safe-area insets exposed as `--safe-*`
- Mobile-first from 320px; full-bleed photography; content-driven section height preferred over rigid `100vh`

Desktop: preserve portrait asset proportions; extend surroundings with compatible color—do not stretch portrait masters across wide viewports.

## Components

| Component | Path | Purpose |
| --- | --- | --- |
| `CinematicSection` | `sections/` | Semantic section shell, theme, min-height, layers |
| `SceneBackground` | `shared/` | Registry-backed responsive backgrounds |
| `DecorativeLayer` | `shared/` | Positioned décor (`pointer-events: none`) |
| `WeddingMonogram` | `shared/` | GM monogram (SVG) light/dark |
| `GoldDivider` | `shared/` | Line / lotus / floral / traditional |
| `SectionHeading` | `shared/` | Eyebrow, title, Telugu, divider |
| `TeluguText` | `shared/` | `lang="te"` Telugu roles |
| `ElegantButton` | `shared/` | Burgundy / ivory / gold outline / link / icon |
| `ScrollIndicator` | `shared/` | Keyboard-operable scroll cue |
| `SectionTransition` | `shared/` | Ivory↔burgundy/champagne/plum treatments |
| `SafeAreaContainer` | `shared/` | Safe-area + floating control padding |
| `ImageFallback` | `shared/` | Graceful missing-image treatment |
| Animation primitives | `animation/` | FadeIn, RevealText, StaggerGroup, GentleFloat |

## Image loading

- Use `src/config/assets.ts` + registry variants
- `SceneBackground` selects by preferred width; lazy-load noncritical assets
- Do not preload all public WebP files on a single route

## Design studio

Development only: `/dev/design-system` (404 in production via middleware + `notFound()`).

## Known limitations

- Temple door panels remain provisional (Phase 04 dependency)
- Ganesha art includes baked-in lamps — do not duplicate
- Couple photographs and some petal/flame sources still missing
- Flame/petal images seen outside the workspace are not registered until imported into `source-assets/`
