# Grand Temple Courtyard Entrance — Implementation Report

**Status:** Ready for visual approval (opening only)  
**Checkpoint before work:** `8bebeb8`  
**Preserved:** `7950a4a` · `e28c4f1` · `82820b0` · `259b1ab` · `a18a632`

## What changed

Replaced the active wooden-door opening with a **Grand Temple Courtyard** camera journey based on the supplied reference.

### Production path

- `TempleCourtyardEntrance` is now mounted from `InvitationExperience`
- Wooden-door components remain in the repo for rollback (`GrandEntrance`, door layers, etc.) but are **not** active

### Experience

1. Courtyard plate at sunrise (cleaned of baked UI glyphs where practical)
2. Independent living overlays: toran, bells, banana foliage, flames, pond ripples, petals, muggu reveal, sunrise breath
3. Live typography: **శ్రీ గణేశాయ నమః**
4. **OPEN INVITATION** ceremonial button
5. Multi-layer parallax dolly (far / mid / near) toward the mandap
6. Warm handoff into Illustrated V2C Sacred Ganesha

## Validation

- lint ✅ · typecheck ✅ · build ✅
- Playwright production QA ✅ (`finalPhase: entered`)
- Recording: `video/full-courtyard-entrance-390.webm`

## Known limitations

- Many architectural ornaments remain baked into the courtyard JPG; overlays add independent motion, they do not cut every object free
- Plate UI heal patches soft-cover residual baked glyphs; live text/button are the authoritative UI
- Optional SFX files still missing under `public/assets/audio/`
- Prefer production server for interaction QA if turbopack HMR flakes
