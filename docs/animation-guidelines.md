# Animation Guidelines

Central tokens: `src/config/animations.ts` (general Motion primitives).  
Entrance cinematic tokens: `src/config/entrance-animation.ts`.

## Ownership rules

| Concern | Owner |
| --- | --- |
| Simple opacity / editorial text | Motion (`FadeIn`, `RevealText`, etc.) |
| Temple door `rotateY`, camera scale/position, entrance timeline | **GSAP only** (`useEntranceSequence`) |
| Same transform property | Never animate with Motion and GSAP simultaneously |

## Timing (general)

| Intent | Duration |
| --- | --- |
| Control feedback | 150–200ms |
| Hover | 200–300ms |
| Decorative reveal | 600–900ms |
| Editorial text | 800–1200ms |
| Atmosphere transition | 1000–1600ms |
| Entrance cinematic sequence | ~4s (`entranceAnimation.timing`) |

Easing: `soft`, `ceremonial`, `settle` in `animations.ts`; entrance doors use GSAP `power3.inOut`.

## Entrance sequence (Phase 04C + 04D)

1. Typography / readability fade  
2. Brief anticipation (+ optional temple bell when audio exists)  
3. Dual door **inward** open — left `+84°`, right `−84°` (free edges → −Z)  
4. Hold revealed corridor + ceremonial petal shower  
5. Camera scale **1.2** / yPercent **−3** + mandap crossfade (~3.8s total)  
6. Fire `onComplete` / `wedding:entrance-complete` (temporary welcome disabled on production root)

Atmosphere ownership: CSS flames + canvas petals/dust via `EntranceAtmosphere` (not a second GSAP timeline on door transforms).

Reduced motion: disable petals/dust; freeze flame flicker; short non-rotating interior crossfade; skip control during active phases.

Replay must kill timelines, reset transforms, and not leak particle loops / audio.

## Blessings sequence (Phase 05)

Owned by Motion (`DivineBlessings` + blessings children), **not** GSAP.

| Stage | Approx. | Motion |
| --- | --- | --- |
| 1 Settle | 0–0.5s | Section opacity settle into ivory mandap |
| 2 Ganesha | 0.5–1.2s | Opacity + slight Y |
| 3 Invocation | 1.0–1.8s | Telugu namaha + EN lines + blessing |
| 4 Names | 1.6–2.7s | Goutham → & → Madhuri stagger |
| 5 Announcement | 2.5–3.1s | Divider + శుభ వివాహం + THE WEDDING |
| 6 Scroll cue | 3.0–3.5s | Ornamental chevron (date CTA when Phase 06 enables it) |

Scrolling is **not** locked for the full reveal. Use `useSafeReducedMotion` for hydration-safe reduced-motion paths. Events: `wedding:blessings-ready`, `wedding:blessings-reveal-complete`.

## Date reveal (Phase 06)

Owned by Canvas + Motion — **not** GSAP.

| Beat | Behavior |
| --- | --- |
| Scratch | Pointer strokes, `destination-out`, coverage sample → 60% auto-complete |
| Foil fade | ~400–600ms opacity (shorter if reduced motion) |
| Petals | Brief sprite burst on reveal only; skipped for reduced motion |
| Countdown | Opacity settle when `visible`; digit updates every 1s (no layout thrash) |

Events: `wedding:date-revealed`. Touch-action none is canvas-scoped only.

## Family introduction (Phase 07)

Owned by Motion `FadeIn` — **not** GSAP. Calmer than entrance.

| Beat | Behavior |
| --- | --- |
| Heading | Soft opacity + lotus divider |
| Groom / bride | Frame → monogram/portrait → name → optional details (`once: true`) |
| Union closer | Lotus divider + blessing lines |

No facial animation. No heavy particles. `FadeIn` uses `useSafeReducedMotion`.

## Sacred Beginning (Phase 08)

Owned by Motion `FadeIn` — **not** GSAP. Devotional, restrained.

| Beat | Behavior |
| --- | --- |
| Environment | Mandap plate settles under ivory readability wash |
| Heading | Eyebrow → మంగళారంభం → EN title → lotus → virtues |
| Center | Spacer over baked altar (no stacked vessel animation) |
| Message | Sacred blessing + Telugu line + Phase 09 cue |

No flame sprites (baked deepams). No parallax. Event: `wedding:sacred-beginning-ready`.

## Wedding traditions (Phase 09)

Owned by Motion `FadeIn` + short canvas burst — **not** GSAP. Cultural storytelling; not schedule autoplay.

| Beat | Behavior |
| --- | --- |
| Section intro | Eyebrow → Telugu → EN → lotus → disclaimer |
| Ritual artwork | Soft opacity reveal (`once: true`) |
| Talambralu | ~2.4s rice-grain shower on enter; remount to replay |
| Saptapadi | Seven lotus markers stagger; always visible if reduced-motion |
| Navigator | Scrolls to `#ritual-{id}`; does not lock vertical scroll |

Events: `wedding:ritual-entered`, `wedding:talambralu-revealed`, `wedding:saptapadi-revealed`.  
See `docs/ritual-animation-guide.md`.

## Primitives (Phase 03)

| Component | Behavior |
| --- | --- |
| `FadeIn` | Opacity fade (`useSafeReducedMotion`) |
| `RevealText` | Fade + slight upward settle |
| `StaggerGroup` | Staggered children |
| `GentleFloat` | Slow vertical loop for décor |

## Reduced motion

- Honor `prefers-reduced-motion` via `useSafeReducedMotion` / entrance hook path  
- Collapse decorative loops; do not force the full door cinematic  
- Clear any temporary scroll lock after the sequence ends  
- Family content remains fully visible without prolonged reveals  

## Still later

- Full scroll choreography across remaining wedding sections  
- Audio-synced motion when approved tracks exist  
