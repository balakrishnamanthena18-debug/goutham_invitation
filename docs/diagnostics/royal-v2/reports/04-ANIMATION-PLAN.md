# Animation Plan (post storyboard approval)

Do **not** implement until Gate 2 clears.

| Scene | Motion intent | Technique |
| --- | --- | --- |
| Doors | Preserve existing GSAP open + handoff | Existing |
| Sacred | Slow light breathe; soft flame flicker; restrained petal drift | CSS / existing flame sprites |
| Family | Gentle parallax on florals; typography fade-in | Motion |
| Couple Reveal | Camera dolly-in; name reveal; floral foreground drift | Motion + GSAP if sequencing |
| Rituals | Crossfade / soft dissolve between ceremony plates | Existing ritual nav |
| Mangalyadharana | Optional Mangalyam focus pull | Motion |
| Talambralu | Rice/petal particle fall | Canvas / existing particles |
| Date | Calm typography settle | Motion |
| Finale | Soft courtyard light; preserve directions/calendar | Existing actions |

Respect `prefers-reduced-motion`. No spinning props, bounce text, or fake 3D spins of flat people.
