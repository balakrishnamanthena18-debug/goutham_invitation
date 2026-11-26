# Goutham & Madhuri Wedding Invitation

Premium cinematic Telugu wedding invitation (Next.js App Router · TypeScript · Tailwind CSS · Motion · GSAP).

**Confirmed:** Goutham & Madhuri · Friday, 4 December 2026 · 08:30 AM IST · P.M. Convention, Karimnagar

> Content source: original printed invitation (`docs/confirmed-wedding-details.md`).

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)  
Entrance lab (development only): [http://localhost:3000/dev/entrance-lab](http://localhost:3000/dev/entrance-lab)  
Design studio (development only): [http://localhost:3000/dev/design-system](http://localhost:3000/dev/design-system)  
Asset studio (development only): [http://localhost:3000/dev/assets](http://localhost:3000/dev/assets)

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run assets:audit` | Audit `source-assets/` |
| `npm run assets:optimize` | Optimize into `public/assets/` + refresh registry |
| `npm run assets:validate` | Validate registry vs files |

## Configuration

- Wedding facts: `src/config/wedding.ts`
- Asset registry: `src/config/assets.ts` + `asset-registry-data.json`
- Design tokens: `src/app/globals.css`
- Fonts: `src/lib/fonts.ts`
- Layers / motion: `src/config/layers.ts`, `src/config/animations.ts`
- Environment template: `.env.example` (optional until RSVP phase)

Do not invent unconfirmed details (ceremony end, verified map pin, portraits, RSVP contact, music).

## Assets

| Path | Purpose |
| --- | --- |
| `source-assets/` | Original PNGs (preserved, gitignored) |
| `references/` | UX reference screenshots (gitignored) |
| `public/assets/` | Optimized WebP masters and responsive variants |

## Documentation

- `docs/project-brief.md`
- `docs/implementation-roadmap.md`
- `docs/progress.md`
- `docs/design-system.md`
- `docs/typography-guide.md`
- `docs/scene-layering-guide.md`
- `docs/animation-guidelines.md`
- `docs/phase-01-implementation.md`
- `docs/phase-02-implementation.md`
- `docs/phase-03-implementation.md`
- `docs/phase-04a-implementation.md`
- `docs/entrance-asset-specification.md`
- `docs/entrance-layer-map.md`
- `docs/screen-asset-mapping.md`
- `docs/missing-door-assets.md`

## Privacy

Dev builds set `robots: noindex`. `/dev/*` returns 404 in production. Deploy / push only with explicit approval.
