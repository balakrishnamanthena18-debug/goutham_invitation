# Premium Redesign — Scene Map

Seven visual chapters (guest journey). Technical phases may remain finer-grained.

| Chapter | Title | Atmosphere | Primary assets | Content priority |
| --- | --- | --- | --- | --- |
| 01 | The Grand Entrance | Architecture-led, minimal type | Closed temple, doors, frame, aperture | Monogram · auspicious line · Open CTA |
| 02 | Divine Blessings | Bright sacred architecture | Blessings mandap + Ganesha | Ganesha → namaha → short invocation → ancestral → names → శుభ వివాహం |
| 03 | The Auspicious Moment | Courtyard → dark ceremonial | Date courtyard + gold frame | శుభ ముహూర్తం · Forever begins · plaque · countdown (champagne) |
| 04 | Two Families, One Bond | Compact stationery on ivory | Gold portrait frames · monograms | Equal groom/bride hierarchy · parents · place |
| 05 | The Sacred Beginning | Rich mandap, restrained overlay | Mandap lamps / silk | Short Telugu + English · one line of meaning |
| 06 | Join Our Celebration | Invitation plaque | Venue frames / arch (decorative, labeled honestly) | Date · muhurtham · venue · lunch · Directions primary |
| 07 | The Grand Finale | Burgundy + gold farewell | Finale mandap | Blessings · thank-you · discreet audio (later) |

## Prototype coverage (this stop)

| Prototype | Chapter | Route anchor |
| --- | --- | --- |
| Divine Blessings | 02 | `/dev/premium-redesign` top |
| Date + Countdown | 03 | middle |
| Family | 04 | bottom |

## Transition intent (post-approval)

- Entrance → Blessings: existing cinematic handoff (no `scrollIntoView` hijack)
- Later chapters: color-matched blends + soft editorial reveals (not identical fade-ups)
- Native scroll after opening sequence

## Width contract

All chapters share the same `--ph-stage` once production adopts the system.
