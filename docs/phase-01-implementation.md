# Phase 01 — Project Initialization & Production Architecture

**Status:** Complete  
**Date:** 2026-11-25  
**Workspace:** `/Users/balakrishna/goutham_maduri_wedding`

## Objective

Initialize a clean, maintainable Next.js application foundation for the Goutham & Maduri Telugu wedding invitation. No final cinematic screens were implemented in this phase.

## Installed package versions (lockfile)

| Package | Version |
| --- | --- |
| next | 16.4.6 |
| react | 19.3.0 |
| react-dom | 19.3.0 |
| typescript | 5.9.3 |
| tailwindcss | 4.3.3 |
| @tailwindcss/turbopack | 4.3.3 |
| motion | 14.14.0 |
| gsap | 3.15.1 |
| lucide-react | 1.80.0 |
| zod | 4.6.7 |
| @supabase/supabase-js | 2.119.2 |
| sharp | 0.35.5 |
| eslint | 9.39.5 |
| eslint-config-next | 16.4.6 |

All versions are stable releases (no canary / beta / RC).

## Architecture decisions

1. **Scaffold strategy:** Workspace was non-empty (`source-assets/`, `references/`, `.cursor/`, `docs/`). Next.js was created in `next-scaffold-tmp/`, then merged into the root. Scaffold directory removed afterward.
2. **App Router + `src/` + `@/*`:** Matches production roadmap and import alias requirement.
3. **Tailwind CSS v4** via `@import "tailwindcss"` and `@tailwindcss/turbopack` (create-next-app default for Next 16).
4. **Central config:** `src/config/wedding.ts` is the single source of wedding facts; unconfirmed fields are `null` / empty arrays.
5. **Timezone:** `Asia/Kolkata` helpers in `src/lib/timezone.ts`; countdown instant (`weddingDateISO`) remains `null` until muhurtham/time is confirmed.
6. **Assets:** Catalog types only in Phase 01; no mapping of the 47 originals; originals stay outside `public/`.
7. **Secrets:** `.env.example` documents `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `NEXT_PUBLIC_SITE_URL`. App starts without env values. No fake credentials.
8. **Git:** Local repository initialized. `source-assets/`, `references/`, `.env*` (except `.env.example`) ignored. No remote / no push.
9. **Temporary UI:** Ivory background + burgundy text verification page only — not the final design system.

## Folder structure (created)

```
public/assets/{backgrounds,decorations,frames,effects,rituals,couple,branding,audio}/
src/app/{layout.tsx,page.tsx,globals.css}
src/components/{sections,animation,effects,interactive,audio,shared}/
src/config/{wedding.ts,assets.ts}
src/hooks/
src/lib/timezone.ts
src/types/{wedding.ts,assets.ts}
scripts/
tests/
supabase/migrations/
```

## Environment

Copy `.env.example` → `.env.local` when Supabase credentials exist (Phase 11). Not required for `npm run dev`.

## Development commands

```bash
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
npm run start
```

## Validation results (Phase 01)

| Check | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass (static `/`) |
| `npm run dev` | Pass — http://localhost:3000 |
| Starter branding removed | Pass |
| `@/` imports | Pass |
| Env required to boot | No |
| `source-assets` preserved | 47 PNG |
| `references` preserved | 10 JPEG |
| Media HTTP exposure | `/source-assets` and `/references` → 404 |

## Future requirements (not Phase 01)

- Phase 02: asset inventory/mapping, optimize into `public/assets/`, duplicate handling
- Scenes: doors, Ganesha, couple, scratch, countdown, families, rituals, venue, RSVP, finale, audio
- Supabase migrations + RSVP API (Phase 11 per product plan)
- Confirmed content fill-in for families/venue/muhurtham/photos/music

## Remaining blockers

- Unconfirmed wedding content (families, venue, timings, maps, photos, music) — does **not** block Phase 02 asset work or later scaffolding of scenes with placeholders.
