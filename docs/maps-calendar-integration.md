# Maps & Calendar Integration

## Directions

URL (address-based, owner-replaceable via `weddingConfig.venue.directionsUrl`):

`https://www.google.com/maps/dir/?api=1&destination=P.M.%20Convention%2C%20Near%20D-Mart%2C%20Seetharampur%2C%20Karimnagar`

**Limitation:** Exact venue pin has not been independently verified. No Places API / paid Maps SDK.

## ICS

- Title: `Goutham & Madhuri — Wedding Ceremony`
- `DTSTART:20261204T030000Z`
- No `DTEND` (ceremony end unknown)
- Location: printed address
- Description includes Sumuhurtham, lagnam, lunch note

## Google Calendar

Because an end time is required for reliable timed URL prefills and none is confirmed, Google uses an **explicitly labeled all-day** template (`20261204/20261205`) with muhurtham in the details. Guests are not shown a fictional ceremony duration.
