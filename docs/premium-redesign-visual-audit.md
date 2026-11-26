# Premium Redesign — Visual Audit

**Status:** Audit complete · three prototypes awaiting approval  
**Checkpoint:** `92615d2` (`checkpoint: before premium cinematic heritage redesign`)  
**Production invitation:** unchanged  

## Method

- Inspected live homepage + section labs at `localhost:3000`
- Traced defects to CSS tokens, section shells, overlays, and motion states
- Compared against `references/screen-01` … `screen-10` and owner defect notes
- Did **not** treat a green build as design quality

## Defect → root cause

| Defect | Severity | Actual cause (code) |
| --- | --- | --- |
| Nearly invisible supporting text (Blessings) | Critical | `--color-muted-brown` / `--text-muted` (rosewood @ ~62% alpha) on ivory washes; caption roles under-contrast |
| Burgundy numerals on dark countdown | Critical | `WeddingCountdown` uses `text-[var(--color-royal-kumkum)]` inside `.date-reveal-shell` (espresso gradient `#2a1518→#12090c`) |
| Washed-out photography | Critical | Heavy readability overlays: `.blessings-readability` ivory up to **0.72**; `.family-readability` ivory **0.55–0.78** full height; botanical `opacity-[0.22] mix-blend-multiply` |
| Grey / abrupt background endings | Critical | Portrait plates sized to viewport while content grows; shell is dark espresso while plate stops — no color-matched continuation |
| Inconsistent section widths | High | Desktop stages differ: blessings `max-width: 36rem` / `0.62×dvh`; date & family `max-width: 30rem` / `0.5625×dvh` |
| Oversized paragraphs | High | `--type-editorial` / script clamps used for body-like lines; family names `clamp(2.6rem, 11vw, 3.6rem)` with large vertical gaps (`mt-10`, `mt-12`) |
| Excessive vertical spacing | High | `--gap-section: clamp(3rem, 8vh, 6rem)` + repeated dividers + multi-block family copy |
| Repetitive ornamental frames / slogans | High | Same gold frame + lotus dividers + repeated “two hearts / sacred journey” lines across chapters |
| Faded sections while scrolling | High | `WeddingCountdown` animate `{ opacity: 0.35 }` when `visible=false`; `FadeIn` starts at `opacity: 0` until `whileInView` |
| Generic buttons / venue disclaimer tone | High | Full-width action stacks + long pin-unverified / decorative-photo copy aimed at developers |
| Plain desktop surround | High | Dark gradient restart per shell; narrow phone-like stage with empty espresso flanks |
| Missing visual storytelling | Critical | Image-under-text blog rhythm (rituals especially); chapters do not share one stage language |

## Confirmed (not animation capture artifacts)

Settled Blessings lab at 390px still shows faint caption under the invocation after reveal completes. Countdown kumkum-on-espresso is a permanent color assignment, not a mid-tween state.

## Before evidence

| File | Subject |
| --- | --- |
| `docs/diagnostics/premium-redesign/before-blessings-390.png` | Current Blessings composition (lab) |

## Prototype after evidence

| File | Chapter | Viewport |
| --- | --- | --- |
| `proto-390-blessings.png` | Divine Blessings | 390 |
| `proto-390-auspicious.png` | Date + Countdown | 390 |
| `proto-390-family.png` | Family | 390 |
| `proto-1440-blessings.png` | Divine Blessings | 1440 |
| `proto-1440-auspicious.png` | Date + Countdown | 1440 |
| `proto-1440-family.png` | Family | 1440 |

## Missing / weak assets (report only)

| Need | Status |
| --- | --- |
| Authentic Telugu mangalyam artwork | Existing mangalya symbol looks unfinished / generic — **do not invent**; needs owner-approved asset or generation prompt after approval |
| Couple portraits | `portraitAssetId: null` — intentional monograms retained |
| Verified venue map pin | Unverified — keep guest-facing notice concise |
| Venue photography | Decorative arch assets only — do not label as venue photos |

## Non-goals of this pass

- No production section replacement
- No Phase 11 RSVP / finale / soundtrack / deploy
