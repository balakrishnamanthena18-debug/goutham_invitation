# Rituals Asset Map (Phase 09)

## Production assignments

| Ritual | Role | Registry ID | Classification | Notes |
| --- | --- | --- | --- | --- |
| Jeelakarra Bellam | Main artwork | `rituals.jeelakarraBellam` | Transparent ceremonial object | Brass tray, betel, cumin/jaggery mounds |
| Mangalya Dharana | Ornamental frame | `dateReveal.frame` | Transparent frame | Symbolic — **not** a real mangalyam photo |
| Mangalya Dharana | Soft wash bg | `sacred.burgundyMandap` | Background environment | Low-opacity via wash |
| Talambralu | Main artwork | `rituals.talambraluBowl` | Transparent ceremonial object | Brass bowl + floral rice |
| Talambralu | Particles | Procedural canvas | Independently animatable effect | Elongated rice grains |
| Saptapadi | Main artwork | `rituals.mandapLamps` | Full photographic scene | Mandap; deepams baked in |
| Saptapadi | Steps | SVG lotus markers | Foreground decoration | Seven thematic labels |
| Shared | Botanical shadow | `blessings.botanicalShadow` | Soft wash | Scenes without full bg plate |

## Inspected, not stacked in production

| Registry ID | Reason |
| --- | --- |
| `rituals.toran` | Would duplicate baked mandap garlands if stacked |
| `rituals.bellChandelier` | Optional atmosphere; unused in Phase 09 scenes |
| Flame sprites | Deepams already baked into mandap plate |

## Missing

| Gap | Blocking? | Intended use |
| --- | --- | --- |
| Authentic mangalyam cutout | No | Replace symbolic మా frame for Mangalya Dharana |
| Homam / Agni photograph | No | Optional Saptapadi enrichment — do not fake fire |
| Isolated pasupu / kumkuma | No | Optional Jeelakarra accents |
| Arundhati visual | No | Required only if enabling ritual 05 |

## Transparency notes

- `rituals.jeelakarraBellam` / `rituals.talambraluBowl`: registry transparency supports `object-contain` + soft drop shadow  
- `rituals.mandapLamps`: opaque plate — `object-cover` in artwork frame  
- Avoid rectangular alpha halos; prefer contain for cutouts  
