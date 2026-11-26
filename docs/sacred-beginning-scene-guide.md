# Sacred Beginning Scene Guide

## Section id

`#sacred-beginning`

## Visual intent

Immersive Telugu wedding mandap storytelling — not a frosted letter card. Guests see authentic ceremonial architecture with live bilingual typography.

## Layer order

1. Dark shell ambience  
2. `rituals.mandapLamps` full-bleed plate (`object-fit: cover`)  
3. Soft CSS lamp glow (no sprite flames)  
4. Ivory readability gradient (stronger at top/bottom for type)  
5. Optional botanical shadow at base  
6. HTML typography (heading → spacer → blessing)

## Why no stacked kalasam / toran / deepam

Inspected plate includes:

- Marigold / jasmine / banana-leaf garlands  
- Brass floor deepams with photographic flames  
- Kalasam-style pots with floral / coconut accents  
- Red silk curtains and golden pillars  

Stacking keyed cutouts would duplicate vessels and lamps. Isolated assets remain in the lab for inspection.

## Animation

`FadeIn` (`whileInView`, `once`) on heading, spacer, and blessing. Reduced motion: content visible without prolonged opacity delays (`useSafeReducedMotion`).

## Accessibility

- `h2` Telugu heading with `lang="te"`  
- Screen-reader description of mandap ceremonial content  
- Decorative images `aria-hidden` / empty alt  
- Native scrolling; no scroll hijack  

## Phase 09

Boundary `#wedding-traditions`. Cue copy visible; navigation disabled until rituals ship.
