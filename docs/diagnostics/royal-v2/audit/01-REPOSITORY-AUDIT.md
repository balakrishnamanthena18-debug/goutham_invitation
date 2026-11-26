# Phase A — Repository Audit

**Status:** Complete · Production scenes **not** modified  
**Rollback checkpoint:** `7950a4a` (verified present)  
**Branch:** `main`  
**Working tree at audit:** modified `docs/progress.md`; untracked creative-reset diagnostics + mangalyam PNG + scripts  

---

## 1. Image generation capability

| Check | Result |
| --- | --- |
| Cursor `GenerateImage` tool | **AVAILABLE** |
| Can save high-res files into project | Yes (via tool output + copy into `public/wedding/royal-v2/`) |
| Reference image conditioning | Supported (`reference_image_paths`) |
| Aspect ratios | `1:1`, `4:3`, `3:4`, `16:9`, `9:16` |
| Fake SVG/CSS substitutes | Forbidden by master prompt — not used |

---

## 2. Source references staged

| ID | Path | Role |
| --- | --- | --- |
| REF-A | `docs/diagnostics/royal-v2/references/REF-A-preferred-visual.jpeg` | Primary ivory–gold Telugu stationery art direction |
| REF-B | `docs/diagnostics/royal-v2/references/REF-B-printed-invitation.jpeg` | Authoritative wedding facts (EN + TE) |
| REF-C | `docs/diagnostics/royal-v2/references/REF-C-rejected-sacred-blessings.png` | Production Sacred Blessings defects to avoid |
| REF-C alt | `docs/diagnostics/royal-v2/references/REF-C-alt-A1-keyed-black.png` | Rejected keyed-black A1 depth failure |

### REF-A art direction (extracted)

- Symmetrical carved ivory sandstone temple arch as portal frame
- Jasmine + marigold + mango leaves + banana plants + brass deepams + pink lotus
- Distant temple gopurams, warm morning light, reflective ceremonial floor
- Couple walking away (back view) toward temple — romantic, cinematic
- Typography in open architectural center — **not** floating grey ovals/cards
- Palette: ivory `#F6E8CD`, antique gold `#C59B57`, maroon text, botanical green, lotus pink
- Do **not** copy sample names/dates from REF-A (Karthik & Ananya etc.)

### REF-B verified facts (matches `weddingConfig`)

- Groom: **Goutham** · Bride: **Madhuri** (never Maduri)
- Friday 4 December 2026 · Sumuhurtham 08:30 AM · Vrushabha Lagnam · Hastha Nakshatram
- Venue: P.M. Convention, Near D-Mart, Seetharampur, Karimnagar
- Invited by: Smt. & Sri Chiranji Vijaya–Vaikuntam
- Ancestral: Late Chiranji Agamma–Rajaiah
- Lunch follows ceremony

### REF-C defects to avoid

- Couple names in Sacred Blessings
- Weak Ganesha hierarchy / floating UI panels
- Keyed-black depth loss (A1)
- Oversized grey/frosted ovals and incoherent typography

---

## 3. Current production architecture

Root: `src/app/page.tsx` → `InvitationExperience`

| Scene | Production component | Notes |
| --- | --- | --- |
| Opening doors | `GrandEntrance` / `EntranceScene` / GSAP | **Preserve** — do not redesign |
| Sacred / Blessings | `DivineBlessings` + blessings components | Post-door; redesign after storyboard approval |
| Date reveal | `WeddingDateReveal` + scratch | Preserve interaction |
| Countdown | `WeddingCountdown` | Preserve |
| Family | `FamilyIntroduction` / `FamilyScene` | Verified wording in config |
| Sacred beginning | `SacredBeginning` | Separate from blessings |
| Rituals | `WeddingTraditions` / ritual scenes | Jeelakarra, Mangalya, Talambralu, Saptapadi |
| Venue / Finale | `WeddingVenue` + actions | Directions + calendar must survive |

SSOT: `src/config/wedding.ts`  
Asset registry: `src/config/assets.ts` + `asset-registry-data.json`  
Animation: GSAP entrance; Motion elsewhere; `prefers-reduced-motion` hooks exist  

---

## 4. Existing asset library (high level)

- `public/assets/` — production optimized webp variants (entrance, blessings, rituals, frames, petals)
- `source-assets/` — high-res PNG plates (do not delete)
- Authentic Mangalyam (prototype only): `public/assets/diagnostics/Traditional Gold Double-Pendant Mangalsutra.png` — real alpha
- Recent Downloads candidates (2026-11-26): temple arch (real alpha), courtyard, Ganesha shrine — staged under `assets-raw/` for QA against REF-A

Creative-reset packs under `docs/diagnostics/creative-reset/` remain diagnostic only.

---

## 5. Safety rules for this redesign

1. Do **not** edit production scene layouts until storyboard approval (Gate 2).
2. Preserve doors, verified facts, directions, calendar, audio control.
3. Assets-first workflow: generate/compose approved visuals → then build UI around them.
4. Do not register generated assets into production registry until approved.
5. Keep `7950a4a` as rollback.

---

## 6. Next phase

**Phase B** — Generate / validate the 22 royal-v2 assets into `public/wedding/royal-v2/` with typed inventory.  
**Phase C** — Compose 390×844 storyboard + contact sheet → stop for approval.
