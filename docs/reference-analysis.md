# Reference Analysis — Ten Invitation Screenshots

**Workspace:** `/Users/balakrishna/goutham_maduri_wedding`  
**Folder:** `references/`  
**Verified count:** 10 JPEG screenshots  
**Readability:** All 10 readable (valid JPEG magic; openable for visual inspection)  
**Inspection date:** 2026-11-25 (Phase 00)

## Critical usage rules

These screenshots are **UX/style references only**, not content sources.

- Demo couple / event identity in the references (e.g. Amit & Ishwary, engagement 18 Nov 2026, Top Glove venue) must **never** be treated as Goutham & Maduri facts.
- Do **not** reproduce creator watermarks/logos (e.g. Zubizo / Zubizoart) or Instagram chrome.
- Do **not** use people appearing in reference photos as the actual couple.
- Interactive text and controls must remain real UI — never flattened into images.
- Confirmed project facts: Groom **Goutham**, Bride **Maduri**, wedding **Friday 4 December 2026**, timezone **Asia/Kolkata**.

## Shared visual language (across screens)

| Trait | Observation |
| --- | --- |
| Format | Mobile-first vertical invitation (~9:16), often filmed as Instagram Reel of a phone |
| Palette | Ivory/cream parchment, deep maroon/burgundy, antique gold/brass, warm wood, soft leaf green |
| Architecture | Temple/palace arches, carved doors, pillars, mandap-like depth |
| Decor | Marigold/jasmine garlands, banana leaves, red silk drapes, brass deepams, petals |
| Type | Elegant serif headlines, script for names, smaller caps/labels; poetic microcopy |
| Audio | Persistent speaker / mute control on multiple screens |
| Motion cues | Open CTA, scroll chevrons, scratch card, leaf-shadow atmosphere, curtain/lamp glow |

---

## Screen 01 — Grand entrance

**File:** `references/screen-01-grand-entrance.jpg`

| Aspect | Analysis |
| --- | --- |
| Layout | Full-bleed temple/palace doorway as hero plane; centered invitation copy mid-door; bottom pill CTA |
| Background | Carved dark wooden double doors in stone arch; warm golden-hour light |
| Typography | Small caps line (“WITH ALL OUR HEARTS”); large serif invite line; script couple names; date line |
| Decorative elements | Marigold/white torans, red side drapes, brass floor deepams on steps, banana-leaf greenery |
| Expected interactions | Primary: **Open the invitation** CTA; audio play/mute affordances; doors likely animate open / zoom-in after tap |
| Implementation notes | Prefer CSS 3D / layered door reveal using `source-assets` temple entrance plates; keep CTA as live button |

---

## Screen 02 — Divine blessings

**File:** `references/screen-02-divine-blessings.jpg`

| Aspect | Analysis |
| --- | --- |
| Layout | View through ornate arch; Ganesha motif top-center; blessing copy stack; bottom scroll prompt |
| Background | Sandstone arch, cream parchment interior, soft foliage depth beyond |
| Typography | Sanskrit/shloka-style greeting; short blessing line; large script names; spaced uppercase event label |
| Decorative elements | Gold Ganesha icon, red/white vertical malas, brass deepams on pedestals, red curtains with gold tassels |
| Expected interactions | Scroll / continue (“Reveal our date”); persistent mute toggle |
| Implementation notes | Blessing text must be live typography; Ganesha from assets (e.g. golden Ganesha plate); do not bake names into art |

---

## Screen 03 — Scratch before reveal

**File:** `references/screen-03-scratch-before.jpg`

| Aspect | Analysis |
| --- | --- |
| Layout | Poetic header stack above centered arched scratch card; CTA under card |
| Background | Soft temple corridor / entrance blur; leaf shadows; cream atmosphere |
| Typography | Section label; large serif hook; italic support line; family-blessing line; card title “Reveal our date” + “SCRATCH GENTLY” |
| Decorative elements | Red silk drape on pillar, hanging brass lamp, floor deepam with flowers, banana leaves, marigold hanging strands |
| Expected interactions | **Canvas scratch-to-reveal** on the arched card; “Save the date” button; mute control |
| Implementation notes | Scratch layer is interactive Canvas; reduced-motion path should expose date without requiring scratch |

---

## Screen 04 — Scratch after reveal

**File:** `references/screen-04-scratch-after.jpg`

| Aspect | Analysis |
| --- | --- |
| Layout | Same scene as screen 03 after reveal; date block replaces scratch cover |
| Background | Same ivory temple-entrance atmosphere with maroon drape and lamps |
| Typography | Same poetic stack; revealed date hierarchy (month small / day large / weekday · year); time line with rules |
| Decorative elements | Same heritage framing as screen 03 |
| Expected interactions | Post-reveal celebration micro-motion optional; **Save the date** remains; mute control |
| Implementation notes | Revealed date for this project must be **Friday · 4 · December · 2026** from config — never copy reference engagement date/time |

---

## Screen 05 — Family introduction

**File:** `references/screen-05-family-introduction.jpg`

| Aspect | Analysis |
| --- | --- |
| Layout | Centered vertical lineage blocks (groom side then bride side); poetic closer; ceremonial foreground at bottom |
| Background | Soft cream-to-gold glow; lower third filled with ritual still-life |
| Typography | Small relationship labels + parent lines; large script primary name; italic dual-family quote |
| Decorative elements | Small sacred emblem near names; red ceremonial cloth, glowing diyas, scattered white petals, reflective floor |
| Expected interactions | Scroll-driven reveal / staggered text entrance; no form controls |
| Implementation notes | Use **placeholders** until Goutham/Maduri family names and photos are confirmed; never invent parents |

---

## Screen 06 — Personal invitation / sacred beginning

**File:** `references/screen-06-personal-invitation-sacred-beginning.jpg`

| Aspect | Analysis |
| --- | --- |
| Layout | Upper frosted message card over couple photo; lower deep-maroon “sacred beginning” panel with monogram |
| Background | Top: soft couple photograph; bottom: solid burgundy with gold frame |
| Typography | Caps audience line; long serif personal letter; gold monogram; “A SACRED BEGINNING”; paired blessing lines |
| Decorative elements | Gold divider ornament; faint couple attire visible under card; gold monogram |
| Expected interactions | Scroll continuity; optional parallax on photo; mute control elsewhere in flow |
| Implementation notes | Personal letter is live text; monogram should become **G & M** when designed; couple photo is optional until real assets exist |

---

## Screen 07 — Venue overview

**File:** `references/screen-07-venue-overview.jpg`

| Aspect | Analysis |
| --- | --- |
| Layout | Header (“WHERE WE CELEBRATE”) + venue title + poetic line; white info card with day/time columns and address; map preview in card |
| Background | Cream parchment with floral corners; gold architectural side framing; soft physical props at edges |
| Typography | Spaced caps label; large serif venue name; italic poetic support; compact day/time labels |
| Decorative elements | Thin gold border, floral corner motifs, red/gold lower heritage band (in venue sequence) |
| Expected interactions | Scroll into logistics; map peek; later CTAs on screen 08 |
| Implementation notes | Venue name/address/time remain TBD in config until confirmed; no fake venue data |

---

## Screen 08 — Venue map & directions

**File:** `references/screen-08-venue-map.jpg`

| Aspect | Analysis |
| --- | --- |
| Layout | Continues venue card: embedded map focus + dual direction buttons |
| Background | Same parchment / gold frame / heritage footer language as overview |
| Typography | Venue title retained; microcopy “Your journey to our celebration”; button labels |
| Decorative elements | Traditional red-gold bottom motif; soft gold side lamps/pillars out of focus |
| Expected interactions | **Real** Google Maps (and optional Waze) external links; map embed or static map + link — never a fake map |
| Implementation notes | Buttons only enable when maps URL is configured; honest empty/TBD state otherwise |

---

## Screen 09 — RSVP

**File:** `references/screen-09-rsvp.jpg`

| Aspect | Analysis |
| --- | --- |
| Layout | Maroon header band with gold RSVP headline; cream form card with large tap targets |
| Background | Deep burgundy header; off-white form surface |
| Typography | Caps celebration line; large “Kindly RSVP”; supportive serif paragraph; small caps field labels |
| Decorative elements | Soft hanging lantern/bell motifs in header corners |
| Expected interactions | Full name input; attendance choice (accept / decline); guest count selector; optional wish textarea; submit → **real Supabase persistence**; honest success/error |
| Implementation notes | Do not show fake success; keep fields as live controls; wish optional |

---

## Screen 10 — Thank-you finale

**File:** `references/screen-10-thank-you-finale.jpg`

| Aspect | Analysis |
| --- | --- |
| Layout | Dark cinematic vertical: Thank you → tagline → couple portrait fade → With love / names / date / closing line |
| Background | Deep burgundy-to-black glow |
| Typography | Large serif “Thank you”; delicate tagline; script names; ruled date; spaced caps closer |
| Decorative elements | Soft-edged couple photograph blending into darkness; restrained gold accents |
| Expected interactions | Quiet finale; mute still available; optional share (only if implemented without fake claims) |
| Implementation notes | Names/date from config (Goutham & Maduri · 04 · 12 · 2026); omit third-party “made by” watermarks; couple photo optional until provided |

---

## Experience mapping vs project core beats

| Core beat | Covered by references? | Notes |
| --- | --- | --- |
| 1 Temple door entrance | Yes — screen 01 | |
| 2 Ganesha blessings | Yes — screen 02 | |
| 3 Couple introduction | Partial — screens 05–06 / 10 | Dedicated dual-portrait intro may be designed beyond these frames |
| 4 Scratch date | Yes — screens 03–04 | |
| 5 Countdown | **Not shown** in these ten | Implement from product requirements; no reference plate required |
| 6 Family introductions | Yes — screen 05 | |
| 7 Sacred marriage statement | Partial — screen 06 lower panel | |
| 8 Rituals & functions | **Not shown** as a dedicated screen | Ritual stills exist in `source-assets`; schedule TBD |
| 9 Venue & navigation | Yes — screens 07–08 | |
| 10 RSVP | Yes — screen 09 | |
| 11 Thank-you finale | Yes — screen 10 | |
| 12 Background music + control | Implied across screens | Music file still optional/missing |

## Reference → source-asset alignment (high level)

Strong decorative coverage already in `source-assets/` for entrance doors, red curtains, toran, Ganesha, deepams, frames, mandap/courtyard atmospheres, ritual trays/bowls, RSVP-style stationery frames, and map-style frames. Gaps are mainly **personal photography**, **confirmed venue media**, **audio**, and **split interactive door parts** (optional; full entrance composites exist).
