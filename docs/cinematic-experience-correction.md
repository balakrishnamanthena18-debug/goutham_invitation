# Cinematic Experience Correction

**Status:** Ready for manual visual approval — phase-wise development remains paused.  
**Date:** 2026-11-26  
**Checkpoint:** `6cf7b41` (pre-correction)

## Root cause — doorway artifacts

| Symptom | Cause |
| --- | --- |
| Brown vertical streaks in the opened doorway | Residual opaque wood-colored pixels inside `entrance-architecture-frame.png` aperture (~11% of the center region; mean RGB ≈ 178, 93, 34) |
| Gold studs / handle ghosts in the aperture | Metallic fragments left on the frame layer after imperfect Phase 04A.1 extraction |
| Overlapping interiors / “stacked photos” | `entrance.innerMandap` was crossfaded **inside** the doorway aperture during camera enter, while corridor remained visible |
| Scroll-like entrance → blessings | `InvitationExperience` called `scrollIntoView(#divine-blessings)` on entrance complete |

**Not caused by:** new artwork defects in the closed master, open-doorway plate, or inner mandap sources. Original plates retained.

## Assets repaired

| Asset | Change |
| --- | --- |
| `source-assets/entrance-v2/entrance-architecture-frame.png` | Aperture cleared (deep door-box + residual wood/metal islands). Center opaque after repair: **0** |
| `source-assets/entrance-v2/entrance-open-doorway-aperture.png` | Rebuilt from `entrance-open-doorway.png` using cleaned aperture mask + soft edge |
| WebP derivatives | Re-optimized `architecture-frame*.webp`, `open-doorway-aperture*.webp` |

Pre-correction PNG backups:

- `docs/diagnostics/cinematic-correction/backups/entrance-architecture-frame.pre-correction.png`
- `docs/diagnostics/cinematic-correction/backups/entrance-open-doorway-aperture.pre-correction.png`

Diagnostics:

- `inspect-frame-residuals-red.png` — residual map before repair  
- `composite-pass2-white.png` — cleaned frame + aperture on white  
- `inspect-frame-alpha-pass2.png` — cleaned frame alpha  
- `composite-closed-pass2.png` — closed reconstruction check  

## Layer architecture (corrected)

| Layer | Responsibility |
| --- | --- |
| L01 | Clean open doorway (`entrance.emptyDoorway`) |
| L02 | Left wooden door |
| L03 | Right wooden door |
| L04 | Stationary architecture frame (transparent aperture) |
| L05 | Restrained deepam illumination (dust/petals off during open) |
| L06 | Typography + Open control |
| Handoff | Full-scene `BlessingScene` via fixed `CinematicHandoff` — **not** aperture-composited mandap |

Inner mandap / blessings environment is a **separate full-scene transition target**.

## Door + camera

- Hinges unchanged: left `26.99% / 49.31%`, right `72.79% / 49.31%`
- Open angles unchanged: left `+84°`, right `-84°`
- Timing: typography 0.4s → anticipation 0.3s → doors 1.5s → hold 0.3s → camera 0.85s
- Camera: scale `1.36`, `yPercent: -5`, origin `50% 42%` (corridor vanishing point)

## Scene transition

- Removed visible `scrollIntoView` for entrance → blessings
- `CinematicHandoff` fixed overlay cross-dissolves into `BlessingScene`
- Instant scroll jump only while fully covered
- Native scrolling restored after overlay completes
- Reduced-motion: short dissolve cycle, doors snapped open, no smooth scroll fallback

## Storytelling (Screens 01–03)

| Screen | Purpose |
| --- | --- |
| 01 Grand Invitation | GM monogram · శ్రీరస్తు · శుభమస్తు · కళ్యాణమస్తు · **A Sacred Invitation** · Together with our families · Open CTA — **no couple names** |
| 02 Divine Blessings | Namaha · Vakratunda / Suryakoti (two intentional lines) · **Goutham & Madhuri** grand reveal · శుభ వివాహం · ancestral line |
| 03 Wedding Date | SAVE THE DATE · **Forever Begins** · శుభ ముహూర్తం · scratch plaque — not another name intro |

Bride spelling remains **Madhuri** via `weddingConfig`.

## Replay

- Large in-scene Replay button removed from entrance composition
- Discreet text control under Divine Blessings scroll cue
- Restores closed doors, camera, handoff state, typography; preserves scratch session

## Desktop ambience

- Wider portrait stage (`max-width: 36rem`, aspect `0.62×dvh`)
- Warmer side vignettes / soft architectural silhouettes — artwork not stretched

## Lab

`/dev/entrance-lab` adds:

- Alpha inspection silhouette mode
- Atmosphere FX toggle (default off for compositing diagnosis)
- Black / white / checker backgrounds (existing)

## Regression

| Check | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass |
| `npm run assets:validate` | Pass (181 files / 73 registered) |
| `npm run test:entrance` | Pass (incl. handoff + storytelling invariants) |
| `npm run test:date-reveal` | Pass |
| `npm run test:family` | Pass |
| `npm run test:sacred-beginning` | Pass |
| `npm run test:rituals` | Pass |
| `npm run test:venue` | Pass |

## Browser verification notes

Captured under Cursor browser (often `prefers-reduced-motion`):

- `browser-closed-entrance.png` — Screen 01 storytelling (no couple names)
- `browser-handoff-mid.png` — fixed-viewport blessings dissolve cover
- `browser-blessings-settled.png` — Screen 02 Ganesha + Madhuri reveal
- Lab / composite stills for cleaned aperture: `composite-pass2-white.png`, `inspect-frame-alpha-pass2.png`

Handoff lifecycle uses timers (not only `animationend`) so global reduced-motion CSS cannot leave a stuck overlay.

## Remaining limitations

- Flat photographic plates cannot produce true volumetric camera travel — push-in is coordinated 2D scale/origin
- Mild AI open-doorway edge discontinuity vs master exterior may remain at aperture rim; not residual door wood
- Atmosphere (petals/dust) remains restrained until visual approval
- Full motion recording + complete viewport matrix still recommended on a device **without** forced reduced-motion
- Manual review of door open angles (15°–84°) best done in `/dev/entrance-lab` angle presets

## Follow-up fix — door visibility + Screen 2 bleed (2026-11-26)

### Root cause — missing door animation
1. `CinematicSection` always applied `overflow-hidden` + `isolate`, which **flattens CSS `preserve-3d`** in WebKit/Blink so `rotateY` looked like a cut / no swing.
2. `.entrance-stage-frame` also used `overflow: hidden` + `isolation: isolate`.
3. **Critical:** inward `rotateY` sends door free edges to −Z; the corridor plate sat at z=0 in the same 3D context, so swinging doors disappeared **behind** the corridor.
4. Handoff previously could start on `entering`, overlapping the door beat; reduced-motion used instant `.set` with no visible swing.

### Root cause — Screen 2 bleed while scrolling
1. `DivineBlessings` (and later sections) stayed mounted in normal document flow under Screen 1.
2. Scroll unlocked on `entered` before handoff finished, so Screen 2 could peek underneath.

### Fix
- `allowOverflow` on entrance `CinematicSection`; `entrance-shell--doors-live` forces `overflow: visible` during swing
- Corridor `translateZ(-72px)`, frame `translateZ(28px)` so doors stay visible while swinging
- Per-door GSAP `transformPerspective: 1400` + open ±88°
- Entrance `position: fixed` (`sceneLocked`) + `entrance-scene-spacer` until handoff finishes
- Downstream sections **unmounted** until handoff cover; document scroll locked for the whole sequence
- Handoff starts only on `entered` (after doors + camera)
- Reduced-motion still runs a short visible door tween (~0.55s)

### Verification notes (this pass)
- Closed homepage a11y tree: **only** entrance region (no `#divine-blessings` in DOM) while gated
- Scroll locked (`overflow: hidden`) until handoff finishes
- After handoff (~5.6s): `scrollY ≈ 518`, blessings mounted with Goutham / Madhuri
- Mid-open 45–55° pose shows wooden leaves parted with corridor through aperture
- Regression: lint · typecheck · build · assets:validate · all section tests — **pass**

### Screenshots
| File | State |
| --- | --- |
| `docs/diagnostics/cinematic-correction/v2-closed.png` | Closed + Screen 01 |
| `docs/diagnostics/cinematic-correction/v2-mid-open-45.png` | Mid-open doors |
| `docs/diagnostics/cinematic-correction/v2-fully-open.png` | Fully open doorway |
| `docs/diagnostics/cinematic-correction/v2-blessings-after-handoff.png` | Post-handoff blessings |

### Files
- `src/components/sections/CinematicSection.tsx`
- `src/components/sections/GrandEntrance.tsx`
- `src/components/sections/InvitationExperience.tsx`
- `src/components/entrance/EntranceScene.tsx`
- `src/hooks/useEntranceSequence.ts`
- `src/config/entrance-animation.ts`
- `src/app/globals.css`
- `scripts/test-entrance.mjs`

## Stop condition

**Do not continue Phase 11+ until visual approval.** Passing tests alone is not sufficient.
