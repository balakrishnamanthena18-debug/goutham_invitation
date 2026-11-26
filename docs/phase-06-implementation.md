# Phase 06 — Scratch Date Reveal, Countdown & Calendar

**Status:** Complete  
**Date:** 2026-11-25

## Summary

Root invitation continues Divine Blessings → `#wedding-date` scratch reveal → `#wedding-countdown` live timer + Add to Calendar. Blessings “Reveal our date” CTA is enabled. Family section shipped in Phase 07 at `#family-introduction`.

## Selected assets

| Role | Registry ID | Source |
| --- | --- | --- |
| Background | `dateReveal.background` | Golden Temple Courtyard with Brass Lamps.png |
| Frame | `dateReveal.frame` | Ornate Gold Indian Wedding Frame.png |
| Shadow wash | `blessings.botanicalShadow` | Sunlit Botanical Shadow Overlay.png |

## Architecture

| Piece | Path |
| --- | --- |
| Config | `src/config/date-reveal.ts` |
| Date math | `src/lib/wedding-date.ts` |
| Calendar | `src/lib/calendar.ts` |
| Events | `src/lib/date-reveal-events.ts` |
| Coverage | `src/lib/scratch-coverage.ts` |
| Hooks | `useScratchReveal`, `useWeddingCountdown` |
| UI | `ScratchCard`, `ScratchCanvas`, `DateRevealContent`, `AddToCalendarButton` |
| Sections | `WeddingDateReveal`, `WeddingCountdown` |
| Lab | `/dev/date-reveal-lab` |

## Scratch behavior

- Canvas `destination-out` brush with pointer capture
- `touch-action: none` only on the canvas
- Coverage sampled on a stepped grid (not per-event full scans)
- Auto-complete at **60%** erased
- Accessible **Reveal date** button
- `sessionStorage` key `gm-wedding-date-revealed-v1`
- Entrance replay preserves revealed state

## Countdown

- Target: start of **4 Dec 2026 Asia/Kolkata** = `2026-12-03T18:30:00.000Z` until muhurtham confirmed
- Label: “Until our wedding day”
- Phases: before / wedding-day / after
- 1s interval; recalculates from wall clock; visibility refresh

## Calendar

- Google Calendar all-day URL (`20261204/20261205`)
- Downloadable ICS (`DTSTART;VALUE=DATE:20261204`, `DTEND;VALUE=DATE:20261205`)
- Title from `weddingConfig` couple names

## Validation

| Check | Result |
| --- | --- |
| `assets:validate` | pass |
| `lint` | pass |
| `typecheck` | pass |
| `build` | pass |
| `test:entrance` | pass |
| `test:date-reveal` | pass |
| `/` | 200 |
| `/dev/date-reveal-lab` (dev) | 200 |

## Diagnostics

`docs/diagnostics/phase-06/` — before, ~25%, ~50%, revealed, countdown @390.

## Out of scope

Family, rituals, venue, RSVP, soundtrack, deploy.
