# Ritual Animation Guide (Phase 09)

Owned by Motion `FadeIn` + lightweight canvas — **not** GSAP. Ceremonial, restrained.

## Shared reveal cadence

| Window | Beat |
| --- | --- |
| 0.0–0.4s | Scene settles / botanical wash |
| 0.2–0.9s | Artwork opacity via `FadeIn` |
| 0.5–1.2s | Telugu title |
| 0.8–1.5s | English title + description |
| 1.0–2.0s | Ritual-specific effect (if any) |

Guests are never gated on animation completion.

## Presets

| Preset | Ritual | Behavior |
| --- | --- | --- |
| `gentleReveal` | Jeelakarra Bellam | Soft opacity + upward settle |
| `goldReflection` | Mangalya Dharana | Same FadeIn path; metallic sparkle avoided |
| `talambraluShower` | Talambralu | ~2.4s canvas rice burst once per enter; remount to replay |
| `sacredSteps` | Saptapadi | Seven lotus markers stagger via `FadeIn` |

## Talambralu particles

- ~48 elongated elliptical grains (ivory / turmeric gold)  
- Gravity + slight horizontal drift + rotation  
- Hard stop at 2400ms; no continuous loop  
- Trigger: IntersectionObserver (~35%) or Replay (component remount `key`)  
- Reduced motion: no canvas; static bowl only  

## Saptapadi steps

- Always rendered in DOM (visible under reduced motion)  
- Thematic labels: Nourishment → Companionship  
- Not a corporate timeline / progress bar  

## Events

`wedding:ritual-entered`, `wedding:talambralu-revealed`, `wedding:saptapadi-revealed` — for future audio only.

## Avoid

Heavy zoom, spinning sacred objects, bouncing headings, typewriter Telugu, continuous parallax, confetti-as-rice.  
