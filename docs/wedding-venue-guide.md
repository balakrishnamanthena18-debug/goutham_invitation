# Wedding Venue Guide

Section `#wedding-venue` — luxury stationery presentation of confirmed celebration details.

## Content (from weddingConfig)

- Auspicious invocation (శ్రీరస్తు / Srirasthu…)
- Date plaque + శుభ ముహూర్తం / 08:30 AM IST
- Lagnam & Nakshatram
- కళ్యాణవేదిక · P.M. Convention address (EN + TE)
- Lunch follows ceremony
- Get Directions · Copy Address · Google Calendar · ICS download
- Hosts + compliments

## Art direction

Atmospheric `venue.background` is **decorative mandap imagery**, not a photograph of P.M. Convention. Guests are told this in a caption.

## Actions

| Control | Behavior |
| --- | --- |
| Get Directions | Opens `venue.directionsUrl` in a new tab (`noopener`) |
| Copy Address | Clipboard + `aria-live` status |
| Google Calendar | All-day template; time in description |
| Download ICS | Timed start, no end |

## Accessibility

Keyboard-focusable controls, live region for copy feedback, reduced-motion via `FadeIn`, native scrolling.
