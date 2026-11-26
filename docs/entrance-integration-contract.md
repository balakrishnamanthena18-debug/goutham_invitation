# Entrance → Phase 05 Integration Contract

The cinematic entrance is a self-contained section. Phase 05 (Divine Ganesha Blessings) should **append after** it, not rebuild the door timeline.

## Completion signals

| Mechanism | Details |
| --- | --- |
| React prop | `GrandEntrance` `onComplete?: () => void` — fired once when phase becomes `entered` |
| React prop | `onPhaseChange?: (phase: EntrancePhase) => void` |
| DOM event | `document` CustomEvent `wedding:entrance-complete` (`detail: { phase: "entered", reducedMotion }`) |
| DOM event | `wedding:entrance-phase` (`detail: { phase }`) |
| Sentinel | `#entrance-integration-boundary` with `data-phase`, `data-complete`, `data-reduced-motion` |

Constants: `src/lib/entrance-events.ts`

## Phase 05 wiring (implemented)

```tsx
// InvitationExperience (mounted from page.tsx)
<GrandEntrance
  showTemporaryWelcome={false}
  onComplete={/* activate blessings + scroll #divine-blessings */}
  onPhaseChange={/* preload art; reset on closed */}
/>
<DivineBlessings active={blessingsActive} revealKey={revealKey} />
<div id="wedding-date" data-phase06-boundary="true" aria-hidden />
```

See also: `docs/blessings-integration-contract.md`.

## Guarantees

- On `entered`, document `overflow` is cleared (scroll unlocked for following content)
- Replay returns to `closed` and resets completion so `onComplete` can fire again
- Reduced-motion users still reach `entered` via the short non-rotating path
- Missing audio never blocks completion
- Temporary welcome is optional via `showTemporaryWelcome` (**false** on production root as of Phase 05)

## Do not

- Create a second page-transition GSAP timeline that fights door/camera transforms
- Leave the baked closed master behind animated door leaves
- Require rebuilding entrance assets for Ganesha
