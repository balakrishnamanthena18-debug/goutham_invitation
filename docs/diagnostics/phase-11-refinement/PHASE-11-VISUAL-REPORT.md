# Phase 11 — Targeted Premium Visual Refinement

**Status:** Awaiting manual visual approval (not design-approved)  
**Base checkpoint:** `a0ed8e7`  
**QA package checkpoint:** `f540eb8`  
**Working tree:** Phase 11 refinements (uncommitted until you request a commit)

---

## 1. Changed-file summary

| Area | Files |
| --- | --- |
| Doors / handoff | `EntranceScene.tsx`, `GrandEntrance.tsx`, `useEntranceSequence.ts`, `entrance-animation.ts`, `CinematicHandoff.tsx`, `globals.css` |
| Sacred | `SacredHeading.tsx`, `SacredBlessingMessage.tsx`, `SacredBeginning.tsx`, `globals.css` |
| Family | `FamilyScene.tsx`, `FamilyIntroduction.tsx`, `FamilySectionHeading.tsx`, `GroomIntroduction.tsx`, `BrideIntroduction.tsx`, `FamilyDetails.tsx`, `globals.css` |
| Blessings | `WeddingAnnouncement.tsx`, `DivineBlessings.tsx`, `globals.css` |
| Venue | `VenueHeading.tsx`, `VenueMuhurtham.tsx`, `VenueLunch.tsx`, `globals.css` |
| QA | `scripts/phase-11-visual-qa.mjs`, `docs/diagnostics/phase-11-refinement/` |

**Preserved:** wedding config content, RSVP/calendar/maps actions, scratch/countdown/rituals flows, asset paths, Phase 11 scope only.

---

## 2. Visual before / after

Evidence under `docs/diagnostics/phase-11-refinement/`:

| Subject | Before | After (390×844) |
| --- | --- | --- |
| Entrance closed | `before/doors-closed.png` | `after/390x844/01-entrance-closed.png` |
| Doors mid (audit) | `before/doors-50.png` / `doors-live-mid.png` | `doors-live/live-frame-0*.png` |
| Handoff | `before/handoff-mid.png` | `doors-live/handoff-settled.png` |
| Blessings | `before/blessings.png` | `after/390x844/07-divine-blessings.png` |
| Family | `before/family-groom.png` | `after/390x844/11-family-groom.png` |
| Sacred | `before/sacred.png` | `after/390x844/13-sacred-beginning.png` |
| Venue | `before/venue.png` | `after/390x844/18-venue.png` |

Also captured: `320×568`, `375×667`, `430×932`, `desktop-1440`.

---

## 3. Door animation frame comparison

Live frames (not forced poses) during actual open sequence:

1. `doors-live/live-frame-01.png` — early swing  
2. `doors-live/live-frame-02.png` — mid open, corridor readable  
3. `doors-live/live-frame-03.png` — deeper open  
4. `doors-live/live-frame-04.png` – `06` — late swing / camera push  
5. `doors-live/handoff-settled.png` — blessings landed  

### What improved
- Masked teak backplanes reduce corridor glow-through wood alpha  
- Bleed masks + camera re-clip during dolly reduce side spill into shell  
- Softer camera scale (`1.24`) / yPercent (`-2`)  
- Warm handoff veil instead of hard black flash  
- Longer dissolve (`~900ms` + buffer)

### Remaining door concerns
- Thin hinge/threshold gaps still visible mid-swing  
- Leaves can still read thin/paper-like at steep angles  
- Minor seam at door bottoms vs stone threshold  

---

## 4. Mobile responsiveness

| Viewport | Overflow | Notes |
| --- | --- | --- |
| 320×568 | none reported | Sections fit; denser stack |
| 375×667 | none | OK |
| 390×844 | none | Primary review |
| 430×932 | none | OK |
| 1440×900 | none | Stage ~672px centered |

---

## 5. Technical validation

| Check | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass |
| Interactions preserved | Open invitation, handoff, scroll, scratch/countdown/rituals/venue actions unchanged in code paths |
| Tailwind IntelliSense | Still ≠ compiler failures |

---

## 6. Remaining visual concerns (honest)

1. **Sacred footer niche** — softer than solid ivory cards, but can still read as a frosted oval over the mandap; heading integrates better than the footer CTA block.  
2. **Blessings lower copy** — stronger floor shade + ivory type, but ancestral lines can still soften on the brightest floor highlight; dark control strip under the plate remains for “Reveal / Replay”.  
3. **Family** — richer plate opacity + tighter spacing + darker parents; still relatively high-key / parchment vs deep carved stone.  
4. **Doors** — live mid-frames improved vs prior ghosted force-poses, but hinge gaps and leaf thinness remain.  
5. **Venue** — secondary gold darkened; muhurtham plaque layout intentionally preserved (functional), so it still has a plaque silhouette.

---

## Verdict

Targeted refinements shipped. **Not claiming design approval.**

Review folder: `docs/diagnostics/phase-11-refinement/`  
ZIP: `docs/diagnostics/phase-11-refinement.zip`

Phase 11 stop — waiting for your visual approval before further changes.
