# Project Brief — Goutham & Madhuri Wedding Invitation

## Purpose

Produce a production-ready, premium, interactive Telugu wedding invitation website: a luxury cinematic digital invitation, not a SaaS landing page, generic wedding template, or collage of ordinary cards.

## Confirmed wedding details

| Field | Value |
| --- | --- |
| Groom | Goutham (గౌతమ్) |
| Bride | **Madhuri** (మాధురి) |
| Wedding date | Friday, 4 December 2026 |
| Sumuhurtham | 08:30 AM Asia/Kolkata |
| Venue | P.M. Convention, Near D-Mart, Seetharampur, Karimnagar |
| Timezone | Asia/Kolkata |
| Languages | English and Telugu |
| Source | Original printed invitation |

See `docs/confirmed-wedding-details.md` for the full printed extract.

## Explicitly unconfirmed (do not invent)

- Ceremony end time / duration
- Verified Google Maps pin / coordinates
- Genuine couple / family / venue photographs
- RSVP contact & backend
- Licensed background music
- Additional functions (reception schedule, etc.)
- Full legal names beyond confirmed display lines

## Creative direction

Immersive cinematic experience inspired by traditional Telugu weddings and South Indian temple heritage:

- Carved teak temple doors, antique brass deepams, jasmine garlands, mango-leaf toran
- Red silk, ivory stationery, warm natural sunlight
- Motifs: Ganesha, purna kalasham / ritual vessels, bells, mandap atmosphere

Visual system should feel architectural and ceremonial (layered scenes, soft light, restrained gold), not generic purple gradients, cream+terracotta AI defaults, or dashboard layouts.

**Authoritative UX references:** `references/` (ten screenshots) — detailed in `docs/reference-analysis.md`. Emulate layout rhythm, atmosphere, and interaction patterns only — never copy demo names, venues, dates, watermarks, or people.

## Core experience (target narrative)

1. Cinematic temple door entrance  
2. Divine Ganesha blessings  
3. Couple introduction  
4. Scratch-to-reveal wedding date  
5. Wedding countdown  
6. Bride and groom family introductions  
7. Sacred marriage statement  
8. Telugu wedding rituals and confirmed functions  
9. Wedding venue and navigation  
10. Functional RSVP  
11. Cinematic thank-you finale  
12. Continuous background music and sound control  

## Technology

| Area | Choice |
| --- | --- |
| Framework | Next.js App Router |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS + custom CSS for composition |
| Animation | Motion for React; GSAP only when advanced sequencing is necessary |
| Doors | CSS 3D |
| Scratch reveal | Canvas API |
| RSVP | Supabase persistence |
| Hosting | Vercel (deploy only with approval) |

## Non-negotiable rules

- Mobile-first  
- Preserve original asset files  
- Use existing assets before requesting new images  
- Never invent unavailable family names, venue, muhurtham, or event timings  
- Maintain all wedding information in one centralized configuration  
- Never use photos from reference screenshots as the actual couple  
- Never reproduce reference creator watermarks or logos  
- Never flatten interactive text or controls into images  
- Never use fake maps or fake RSVP success messages  
- Avoid excessive animations, excessive gold effects, generic gradients, and unnecessary UI cards  
- Respect `prefers-reduced-motion`  
- Do not expose database secrets  
- Do not deploy or push without approval  
- Work phase by phase; stop after each phase  
- Missing optional assets must not unnecessarily block project initialization  

## Workspace verification (Phase 00 — 2026-11-25)

Path: `/Users/balakrishna/goutham_maduri_wedding`

| Path | Status |
| --- | --- |
| `source-assets/` | **Verified** — 47 PNG files, all readable |
| `references/` | **Verified** — 10 JPEG screenshots, all readable + visually inspected |
| Application code | Not initialized (by design until later phase) |

### Potential exact duplicates (kept; do not delete)

SHA-256 matched pairs in `source-assets/`:

1. `Elegant Indian Wedding Invitation Panel.png` ≡ `… Panel (1).png`  
2. `Elegant Ivory Gold Wedding RSVP Card.png` ≡ `… Card (1).png`  
3. `Ornate Golden Peacock Oil Lamp.png` ≡ `… Lamp (1).png`  
4. `Ornate Indian Wedding Arch Border.png` ≡ `… Border (1).png`  
5. `Ornate Pastel Map Invitation Frame.png` ≡ `… Frame (1).png`  

### Missing optional assets (non-blocking)

- Real couple / family photographs  
- Confirmed venue photograph  
- Licensed background music (MP3/etc.)  
- Split left/right door leaf plates (optional — full entrance composites exist)  
- Dedicated countdown artwork (countdown not in the ten references)  
- Confirmed ritual/function schedule content (decorative ritual plates exist)

### Design implications (from in-repo references + spot-checked assets)

- Palette: deep maroon/wine, ivory parchment, antique brass gold, teak, marigold, banana-leaf green  
- Opening: temple doors + toran + red drapes + deepams → Ganesha blessing → scratch date → families → sacred letter → venue/map → RSVP → dark thank-you  
- Live typography and controls over decorative plates; Canvas for scratch; real maps/RSVP only  

## Configuration principle

Once the app exists, a single typed config module owns:

- Couple names (EN/TE), date ISO, timezone  
- Feature flags (RSVP, audio, rituals, families, venue, etc.)  
- Event list only when confirmed  
- Asset path map into `public/` (or equivalent)  
- Audio source path / mute defaults  
- Meta (title, robots, demo flag)  

No scattered hard-coded wedding facts in scene components.

## Success criteria (project-level)

- Feels like a luxury Telugu invitation end-to-end on mobile  
- All twelve core experience beats implemented with real interactions where specified  
- RSVP persists to Supabase; success only after real write  
- Accessible reduced-motion path; no secrets in client or git  
- Lint, typecheck, and production build green before each phase is marked done  
