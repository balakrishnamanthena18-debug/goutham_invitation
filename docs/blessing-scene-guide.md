# Blessing Scene Guide

Art direction and layout notes for Phase 05 Divine Blessings.

## Intent

A calm ceremonial beat after the temple doors — not a second “landing page.” Continuity with the entrance corridor, then a brighter ivory mandap for burgundy typography.

## Background

- **ID:** `blessings.background`
- **Feel:** Sandstone/ivory arch, jasmine/red floral torans, brass bells, standing deepams baked into the plate, soft god-rays
- **Fit:** `cover`, position `center top`
- Do **not** use `references/screen-02-divine-blessings.jpg` as production art

## Readability

Central soft ivory radial (`.blessings-readability`) — not a white card. Extra lower wash supports శుభ వివాహం over foreground lamps.

## Ganesha

- **ID:** `blessings.ganesha` · transparency `keyed-black`
- Width ~`clamp(5.6rem, 28vw, 8.1rem)` (~90–130px mobile band)
- Respect baked pedestal lamps — no extra flame anchors
- Reveal: opacity + slight Y only; never animate limbs/face

## Typography stack (top → bottom)

1. శ్రీ గణేశాయ నమః — Noto Serif Telugu / `TeluguText` · `lang="te"`
2. Short EN invocation — Cormorant editorial
3. Blessing caption
4. Couple names — Great Vibes, royal kumkum, vertical Goutham / & / Maduri
5. Gold divider (`GoldDivider` lotus)
6. శుభ వివాహం + THE WEDDING + optional supporting line

Full Telugu sloka + long transliteration live in config but stay off by default.

## Composition guidance (mobile)

Approximate vertical rhythm (content-driven, not absolute locks):

| Zone | % |
| --- | --- |
| Arch / Ganesha | ~10–23 |
| Invocation | ~25–38 |
| Names | ~46–72 |
| Announcement | ~74–85 |
| Scroll cue | ~88–95 |

Short viewports may exceed one screen — native scroll is required.

## Atmosphere

Calmer than entrance: botanical shadow multiply overlay only. No heavy petal shower, dust storms, or reused entrance wick coordinates.

## Reduced motion

Instant/near-instant opacity; no prolonged staging; decorative movement off.
