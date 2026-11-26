# Implementation Roadmap — Goutham & Maduri Wedding Invitation

Work **strictly phase by phase**. After each phase: update `docs/progress.md`, run lint + typecheck + production build (once the app exists), report results, then **stop** and wait for the next phase prompt.

Do not deploy or push without explicit approval.

---

## Phase 0 — Project instructions

**Goal:** Establish always-on rules and documentation only.

**Deliverables:**

- `.cursor/rules/wedding-project.mdc` (`alwaysApply: true`)
- `docs/project-brief.md`
- `docs/implementation-roadmap.md`
- `docs/progress.md`

**Status:** Complete.

---

## Phase 00 — Final verification (current complete)

**Goal:** Verify imported `source-assets/` and `references/`, visually analyze all ten screenshots, update docs, clear missing-folder blocker.

**Deliverables:**

- Count + readability verification for all images  
- `docs/reference-analysis.md` (screen-by-screen)  
- Duplicate + optional-gap notes  
- Updated rules + brief + roadmap + progress  

**Out of scope:** Next.js init, dependencies, UI implementation, deleting/renaming originals.

**Exit criteria:** 47 source PNGs + 10 reference JPEGs verified readable; reference analysis written; docs updated; missing-folder blocker removed.

**Status:** Complete.

---

## Phase 01 — Project initialization & production architecture

**Depends on:** Phase 00 (done). Explicit user approval received.

**Goal:** Initialize Next.js App Router foundation, architecture, config, env template, gitignore, validation — no final invitation screens.

**Deliverables:**

- Next.js + React + TS strict + Tailwind + ESLint + Motion + GSAP + Zod + Lucide + Supabase SDK + Sharp
- Folder architecture under `src/`, `public/assets/`, `scripts/`, `tests/`, `supabase/migrations/`
- `src/config/wedding.ts` + `src/config/assets.ts` (catalog foundation only)
- `.env.example`, local Git, temporary verification page
- `docs/phase-01-implementation.md`

**Checks:** `lint`, `typecheck`, `build`, `dev` — all passed.

**Status:** Complete — wait for approval before Phase 02.

---

## Phase 02 — Advanced asset audit, optimization, mapping & gallery

**Depends on:** Phase 01 (done). Explicit approval received.

**Goal:** Audit all 47 sources; optimize selected derivatives; screen mapping; typed registry; door feasibility; dev-only gallery.

**Deliverables:**

- `scripts/audit-assets.mjs`, `optimize-assets.mjs`, `validate-assets.mjs`, `asset-manifest.mjs`
- `docs/asset-inventory.md`, `asset-audit.json`, `duplicate-assets.md`, `screen-asset-mapping.md`, `asset-optimization-report.md`, `missing-assets.md`, `missing-door-assets.md`, `phase-02-implementation.md`
- Optimized WebP under `public/assets/**`
- `src/config/assets.ts` + `asset-registry-data.json`
- `/dev/assets` development gallery (blocked in production)

**Status:** Complete — wait for approval before Phase 03.

---

## Phase 03 — Premium design system

**Depends on:** Phase 02 (done). Explicit approval received.

**Goal:** Typography, color tokens, motion primitives, bilingual text styles, reusable cinematic shell components, development design studio — no full invitation scenes.

**Deliverables:**

- Semantic CSS tokens + Tailwind v4 `@theme`
- `next/font` Great Vibes / Cormorant / Libre Baskerville / Noto Serif Telugu
- Shared components (section, background, décor, monogram, buttons, transitions, animation primitives)
- `src/config/layers.ts` + `animations.ts`
- `/dev/design-system` (production 404)
- Docs: design-system, typography-guide, scene-layering-guide, animation-guidelines, phase-03-implementation

**Checks:** assets:validate, lint, typecheck, build — all passed. Visual studio inspected.

**Status:** Complete — wait for approval before Phase 04.

---

## Phase 04 — Cinematic temple door entrance

**Depends on:** Phase 03 (done). Split into 04A–04E.

### Phase 04A — Asset preparation (complete)

**Goal:** Select entrance plate, measure door geometry, specify missing layers, entrance lab — no production animation.

**Deliverables:** `entrance-geometry.json`, diagnostics annotation, `/dev/entrance-lab`, updated `missing-door-assets.md`, layer map + specification docs.

**Status:** Complete — wait for masked door/frame/mandap assets + approval before 04B.

### Phase 04B — Layered temple environment (complete)

**Goal:** Replace temporary homepage with production cinematic entrance using verified layers; temporary functional reveal (not final 3D hinge).

**Deliverables:** `GrandEntrance` + entrance components on `/`, phase-04b docs, visual screenshots.

**Status:** Complete — wait for visual approval before 04C.

### Phase 04C — Realistic 3D door opening (complete)

**Goal:** CSS 3D inward hinge rotation using edge-accurate leaves; GSAP cinematic timeline; camera enter + mandap crossfade; lab diagnostics.

**Deliverables:** `useEntranceSequence`, hinge-origin door leaves, phase-04c docs + `docs/diagnostics/phase-04c/`.

**Status:** Complete — wait for visual approval before 04D.

### Phase 04D — Atmosphere and effects (complete)

**Goal:** Flames, petals, dust, illumination, audio foundation; verify inward door rotation.

**Deliverables:** `EntranceAtmosphere` + effects config/hooks, phase-04d docs + diagnostics, audio requirements doc.

**Status:** Complete — wait for visual approval before 04E.

### Phase 04E — Final entrance quality audit (complete)

**Goal:** Animation refinements, mobile optimization, transition quality, Phase 05 integration boundary, cinematic entrance approval.

**Deliverables:** Integration contract, final QA report, phase-04e diagnostics, `test:entrance` script.

**Status:** Complete — approved; Phase 05 proceeded.

**Checks (each subphase):** lint, typecheck, build + relevant visual QA.

---

## Phase 05 — Divine Ganesha blessings (complete)

**Goal:** Scene 2 — darshan / blessing beat after doors; sacred typography (EN/TE); restrained light/motion. Do not duplicate baked-in lamps on Ganesha art.

**Deliverables:** `DivineBlessings` + blessings components, `InvitationExperience`, blessings lab, phase-05 docs + diagnostics, integration contract for `#wedding-date`.

**Status:** Complete — wait for approval before Phase 06.

**Checks:** lint, typecheck, build, assets:validate, test:entrance (Phase 05 invariants)

---

## Phase 06 — Wedding date reveal + countdown (complete)

**Goal:** After blessings (`#wedding-date`); enable “Reveal our date” CTA; Canvas scratch for **Friday, 4 December 2026**; live countdown to wedding-day start (IST) until muhurtham confirmed; Google Calendar + ICS; keyboard/accessible fallback; reduced-motion path.

**Deliverables:** `WeddingDateReveal`, `WeddingCountdown`, scratch/calendar libs, date-reveal lab, phase-06 docs + diagnostics, `test:date-reveal`.

**Status:** Complete — wait for approval before Phase 07.

**Checks:** lint, typecheck, build, assets:validate, test:entrance, test:date-reveal

---

## Phase 07 — Family introductions (complete)

**Goal:** Bride and groom family sections (`#family-introduction`). Confirmed names only; monogram when photos missing; ornamental gold frames; `#sacred-beginning` boundary for Phase 08.

**Deliverables:** `FamilyIntroduction` + family components, family config/lib, `/dev/family-lab`, phase-07 docs + diagnostics, `test:family`.

**Status:** Complete — wait for approval before Phase 08.

**Checks:** lint, typecheck, build, assets:validate, test:entrance, test:date-reveal, test:family

---

## Phase 08 — Sacred Beginning (complete)

**Goal:** Ceremonial mandap storytelling at `#sacred-beginning` — మంగళారంభం; baked kalasam/deepam plate; bilingual sacred message; `#wedding-traditions` boundary.

**Deliverables:** `SacredBeginning` + sacred components, config/events, `/dev/sacred-beginning-lab`, phase-08 docs + diagnostics, `test:sacred-beginning`.

**Status:** Complete — wait for approval before Phase 09.

**Checks:** lint, typecheck, build, assets:validate, test:entrance, test:date-reveal, test:family, test:sacred-beginning

---

## Phase 09 — Authentic Telugu wedding traditions

**Goal:** Ritual storytelling at `#wedding-traditions` — Jeelakarra Bellam, Mangalya Dharana, Talambralu, Saptapadi as cultural storytelling; optional Arundhati config-gated; no invented schedules.

**Deliverables:** `WeddingTraditions`, `wedding-rituals.ts`, Talambralu particles, SacredSteps, `/dev/rituals-lab`, `#wedding-venue` boundary, diagnostics + docs.

**Checks:** lint, typecheck, build, `test:rituals` + prior regression suites — all passed.

**Status:** Complete — wait for approval before Phase 10.

---

## Phase 10 — Confirmed content, venue & navigation

**Depends on:** Phase 09 approval + printed invitation extract.

**Goal:** Madhuri correction; families; muhurtham; countdown; calendar; `#wedding-venue` with directions/copy/calendar; `#rsvp` boundary.

**Status:** Complete — wait for approval before Phase 11.

---

## Phase 10b — Sacred marriage statement (legacy numbering)

**Goal:** Additional sacred typography scene if still distinct after Phase 08; ceremonial atmosphere without clutter.

**Checks:** lint, typecheck, build

---

## Phase 11 — Rituals & confirmed functions

**Goal:** Scene 8 — Telugu ritual storytelling + function list. Render events **only** from config; omit or mark TBD when unconfirmed.

**Checks:** lint, typecheck, build

---

## Phase 12 — Venue & navigation

**Goal:** Scene 9 — venue presentation and real maps/directions link when URL confirmed. No fake maps or invented addresses.

**Checks:** lint, typecheck, build

---

## Phase 13 — Functional RSVP (Supabase)

**Goal:** Scene 10 — real form → API route → Supabase insert; honest success/error; env secrets server-only; schema documented.

**Checks:** lint, typecheck, build + RSVP write test against configured project (no fake success)

---

## Phase 14 — Thank-you finale + audio

**Goal:** Scenes 11–12 — cinematic closing; continuous background music with persistent mute/unmute; autoplay policy handling; reduced-motion respect for non-essential motion (audio still user-controlled).

**Checks:** lint, typecheck, build

---

## Phase 15 — Hardening & polish

**Goal:** Cross-scene continuity, performance (image formats, lazy load), a11y pass, SEO/meta, robots for private invite if needed, final copy pass with confirmed data only.

**Checks:** lint, typecheck, build + mobile QA notes

---

## Phase 16 — Deployment (approval gate)

**Goal:** Vercel project, env vars, production smoke test.

**Blocked until:** Explicit user approval to deploy and/or push.

---

## Phase dependencies (summary)

```
0 Docs → 00 Verify → 01 Foundation → 02 Assets
  → 03 Design system
    → 04 Entrance → 05 Ganesha → 06 Couple → 07 Scratch → 08 Countdown
    → 09 Families → 10 Sacred → 11 Rituals → 12 Venue → 13 RSVP → 14 Finale/audio
      → 15 Polish → 16 Deploy (approval)
```

Scene phases remain sequential by default; only parallelize if the user authorizes.
