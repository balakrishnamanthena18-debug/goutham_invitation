# Grand Living Temple Entrance — Implementation Report

**Status:** Ready for visual approval (opening only)  
**Checkpoint before work:** `a18a632`  
**Prior preserved checkpoints:** `7950a4a` · `e28c4f1` · `82820b0` · `259b1ab`

## Scope completed

Elevated the **closed-door opening experience** so major ceremonial elements animate independently, while preserving Illustrated V2C post-door scenes.

### What changed

1. **LivingTempleLife** — independent overlay motion for:
   - Toran / marigold garlands
   - Jasmine corner strands (L/R, phase-offset)
   - Banana foliage (L/R leaf bend + skew)
   - Silk curtain panels (restrained fabric sway)
   - Brass bells (pendulum from top attachment)
   - Floor Muggu rice-flour stroke reveal
   - Soft architectural light breath
2. **Idle camera breath** — subtle GSAP scale/yoyo on closed doors only (not a full-background zoom substitute for living layers).
3. **Atmosphere** — soft dust enabled while closed; warmer deepam-side illumination.
4. **OPEN THE INVITATION** — ceremonial shimmer + restrained hover lift.
5. **Cinematic handoff** — dissolves into Illustrated V2C Sacred Ganesha with warm ivory/gold wash (photoreal entrance → illustrated wedding world).

### Intentionally unchanged

- Sacred Ganesha content / Family / Couple / rituals / date / finale artwork
- Door hinge geometry and inward `rotateY` swing
- Existing flame sprites + petal field systems
- Audio control UX (SFX files still optional / missing)

## Architecture notes

Many ornaments remain **baked into** the door-frame plate. Independent motion is achieved via soft illustrated overlays (`soft-light` / `multiply`) anchored to architecture, not by claiming baked pixels move.

See `ASSET-MANIFEST.md` and `ANIMATION-LAYERS.md`.

## Validation

- `npm run lint` ✅
- `npm run typecheck` ✅
- `npm run build` ✅
- Playwright production QA ✅ (`finalPhase: entered`, 10 living overlays)
- Idle motion proof: ~19% pixels changed between 0s and 2s (`metrics.json`)
- Full recording: `video/full-entrance-390.webm`

## Outstanding

- No bundled temple-bell / door SFX yet (`public/assets/audio/` placeholders)
- Overlay placement may need art-direction nudges after visual review
- Couple Reveal live design remains **not** final-approved (out of scope)
- Prefer production server for local interaction QA if turbopack HMR flakes
