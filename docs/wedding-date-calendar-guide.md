# Wedding Date & Calendar Guide

## Confirmed Sumuhurtham

`weddingConfig.muhurtham.startsAt` = `weddingConfig.weddingDateISO` =

`2026-12-04T08:30:00+05:30` → `2026-12-04T03:00:00.000Z`

Countdown uses this target via `getCountdownTargetMs()`.

UI copy: **Until our sacred wedding ceremony** / **Counting down to our Sumuhurtham** / ఆ శుభ ముహూర్తం కోసం

## Phases

| Phase | When |
| --- | --- |
| `before` | Now &lt; 08:30 IST Dec 4 |
| `wedding-day` | After start, before Dec 5 00:00 IST |
| `after` | After wedding calendar day |

Wedding-day message does **not** claim the ceremony has finished (end time unknown).

## Calendar

See `docs/maps-calendar-integration.md`.
