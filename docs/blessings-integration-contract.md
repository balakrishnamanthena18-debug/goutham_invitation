# Blessings Integration Contract

Contract between Phase 04 entrance completion, Phase 05 Divine Blessings, and Phase 06 date reveal.

## DOM anchors

| ID | Purpose |
| --- | --- |
| `#grand-entrance` | Entrance section |
| `#entrance-integration-boundary` | Entrance completion sentinel |
| `#divine-blessings` | Blessings section (`blessingsConfig.sectionId`) |
| `#wedding-date` | Phase 06 boundary (`blessingsConfig.dateSectionId`) — empty until date UI ships |

## Entrance → blessings

Controller: `InvitationExperience`

1. Guest opens invitation → entrance sequence runs (unchanged GSAP ownership).
2. On `onComplete` / `entered`:
   - Set `blessingsActive = true` (once per opening; reset on replay).
   - Prefetch already started in `preparing`/`opening`.
   - Scroll to `#divine-blessings` (smooth unless reduced motion).
3. `showTemporaryWelcome` stays `false` on the production root.

## Blessings lifecycle events

Constants in `src/lib/blessings-events.ts`:

| Event | When |
| --- | --- |
| `wedding:blessings-ready` | Blessings become active (`detail.reducedMotion`) |
| `wedding:blessings-reveal-complete` | Staged reveal finishes (or reduced-motion short path) |

Future audio (Phase 13) may listen; missing audio must not block.

## Phase 06 handoff (implemented)

- `#wedding-date` hosts `WeddingDateReveal`.
- `blessingsConfig.showDateNavigation` is **true** — ScrollIndicator “Reveal our date” scrolls to `#wedding-date`.
- Countdown lives in `#wedding-countdown`; family reserved at `#family-introduction`.
- See `docs/blessings-integration-contract.md` companion: `docs/scratch-interaction-guide.md`.

## Replay

On entrance `closed`:

- `blessingsActive → false`
- `revealKey++` remounts Motion reveals
- `window.scrollTo(0)`
- Focus returns to open/replay controls via existing entrance focus logic

Do not mount duplicate `DivineBlessings` trees or nested scroll containers.

## Do not

- Compete with entrance GSAP door/camera timelines
- Flash white/black full-screen between mandap and blessings
- Fake RSVP/date success
- Expose unfinished Phase 06+ sections as guest-facing copy
