# Family Section Guide

## Section id

`#family-introduction` — owned by `FamilyIntroduction`.

## Visual structure (mobile-first)

1. Section heading (EN + TE + supporting line + lotus divider)
2. Groom label → ornamental frame → name → optional family details
3. Lotus divider
4. Bride label → ornamental frame → name → optional family details
5. Combined family blessing + Telugu closer

Desktop retains the portrait-stage width clamp (`family-stage-frame` at `lg+`).

## Frames

- Asset: `dateReveal.frame` (Ornate Gold Indian Wedding Frame)
- Aperture: CSS inset ~13–14% with arch-like radius; portrait/monogram clipped inside
- Bride aperture tone: muted lotus wash (`tone="lotus"`)
- Do not stretch landscape `dateReveal.ivoryFrame` into the portrait box

## Monogram fallback

When `portraitAssetId` is null (current production state):

- Script initial from `firstName.en`
- Ivory / lotus paper gradient
- Role caption (Groom / Bride) under the letter

## Animations

`FadeIn` (`whileInView`, `once: true`) on heading, frames, names, details, blessing.  
`FadeIn` uses `useSafeReducedMotion` — reduced-motion users see content without prolonged opacity delays.

## Atmosphere

Calmer than entrance: static botanical shadow + ivory readability wash. No flame anchors. Decorative effects are CSS/image only (no continuous particles).

## Accessibility

- Semantic `section` + `article` + heading hierarchy (`h2` section, `h3` names)
- Portrait `alt` / monogram `aria-label`
- Telugu via `TeluguText` (`lang="te"`)
- Not gated behind scratch or other interactions

## Lab

`/dev/family-lab` — width presets, force monogram, production / long-names / sample-parents modes. Sample data never mounts on `/`.
