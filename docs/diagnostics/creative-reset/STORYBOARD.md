# Creative Reset — Visual Storyboard (Proposal Only)

**Status:** Direction proposal — **not design-approved**  
**Rollback checkpoint:** `7950a4a` (`checkpoint: creative reset — before post-door visual redesign`)  
**Scope of this package:** Storyboard + prototype frames only. **No full redesign implemented.**

---

## Diagnosis (why refinements failed)

The site currently reads as a **scrolling landing page with wedding textures**, not a **cinematic Telugu invitation**.

Primary failures after the doors:

1. Dark oval / wash panels turning sacred architecture into a caption box  
2. Repeated cream/ivory section rhythm  
3. Rituals reduced to small embedded media  
4. Weak scene-to-scene storytelling (no clear “act” structure)  
5. Text competing with photography instead of living inside it  

Cosmetic polish cannot fix that. The post-door experience needs a **new composition model**.

---

## Preserve (locked)

| Locked | Notes |
| --- | --- |
| Temple door opening (Scene 1) | Approved composition + animation — **do not redesign** |
| Verified wedding facts | From `docs/confirmed-wedding-details.md` / `src/config/wedding.ts` only |
| Directions + calendar | Keep working actions |
| Audio controls | Keep |
| Existing photographic assets | Prefer / reuse before inventing new plates |
| Repository features | RSVP plumbing, configs, labs remain |

Bride name in all future work: **Madhuri** (మాధురి).

---

## Narrative arc (after doors)

| # | Scene | Focal point | Guest feeling |
| --- | --- | --- | --- |
| 1 | Temple entrance | Wooden doors | Anticipation *(preserve)* |
| 2 | Sacred blessings | Ganesha + temple | Reverence |
| 3 | Family invitation | Printed-card composition | Formal invitation |
| 4 | Grand couple reveal | Mandap + **Goutham & Madhuri** | Emotional climax |
| 5 | Wedding rituals | Full-bleed ceremonial stills | Tradition |
| 6 | Date & muhurtham | Date as sacred inscription | Clarity |
| 7 | Finale & venue | Names + venue + actions | Arrival / attendance |

**Experience model:** chaptered cinematic invitation (full-viewport beats, intentional transitions) — **not** a long cream blog scroll.

---

## Scene proposals

### Scene 1 — Temple entrance *(preserve)*

No redesign. Keep doors, hinge motion, corridor reveal, handoff into Scene 2.

---

### Scene 2 — Sacred blessings

**Prototype:** `prototypes/prototype-02-sacred-blessings.jpg`

**Composition**
- Hero: realistic golden Ganesha in carved temple arch  
- Side deepams + jasmine/marigold as architecture, not stickers  
- Minimal text only: Telugu invocation + short shloka  
- Soft glyph readability — **no dark oval**

**Hard rules**
- No couple names here (prototype accidentally shows names — **reject that** for implementation)  
- No frosted cards / cream slabs  

**Grounding assets**
- `backgrounds/blessings/temple-archway-with-diyas.webp`  
- `decorations/architecture/golden-ganesha-with-lamps.webp`

---

### Scene 3 — Family invitation

**Prototype:** `prototypes/prototype-03-family-invitation.jpg`

**Composition**
- Inspired by the **printed Telugu wedding card**  
- Ivory–gold stationery frame as one composition  
- Hosts → groom line → bride line (EN + TE)  
- Compact vertical hierarchy — little or no scroll  

**Verified copy only**
- Hosts: Smt. & Sri Chiranji Vijaya–Vaikuntam  
- Goutham · eldest son · Chiranji Vijaya–Vaikuntam  
- Madhuri · youngest daughter · Miyapuram Anjali–Laxminarayana Chary · Karimnagar  

**Grounding assets**
- `backgrounds/family/golden-invitation-background.webp`  
- Ivory/gold frame plates in `source-assets/`

---

### Scene 4 — Grand couple reveal

**Prototype:** `prototypes/prototype-04-couple-reveal.jpg`

**Composition**
- Full-bleed wedding mandap as the world  
- **Only designated screen** for large **Goutham & Madhuri**  
- Tiny supporting Telugu (e.g. శుభ వివాహం)  
- No venue, no date, no dark oval  

**Grounding assets**
- `backgrounds/rituals/wedding-mandap-golden-lamps.webp`  
- `backgrounds/sacred/burgundy-mandap-decor.webp`  
- `backgrounds/entrance/inner-mandap.webp`

---

### Scene 5 — Wedding rituals

**Prototype:** `prototypes/prototype-05-rituals.jpg` (hero still example)

**Composition model**
- **Four near-full-screen chapters**, not a thumbnail strip:
  1. Jeelakarra Bellam  
  2. Mangalyadharana  
  3. Talambralu  
  4. Saptapadi  
- Each chapter: one ceremonial focal still + short authentic label (EN + TE)  
- Horizontal snap or slow cinematic advance — not a dense card grid  

**Grounding assets**
- `rituals/brass-tray-ritual-offerings.webp`  
- `rituals/brass-bowl-floral-rice.webp`  
- Mandap plates for environmental continuity  

---

### Scene 6 — Date & muhurtham

*(Storyboard only this round — no separate prototype frame required for approval of the four heroes)*

**Must show (verified only)**
- Friday · **4 December 2026**  
- **08:30 AM** Asia/Kolkata  
- **Vrushabha Lagnam** · Hastha Nakshatram  

**Composition**
- Courtyard / brass-lamp world as inscription ground  
- Date as the hero; muhurtham as secondary line  
- No invented end time  

**Grounding assets**
- `backgrounds/date-reveal/golden-courtyard-brass-lamps.webp`

---

### Scene 7 — Grand finale & venue

**Prototype:** `prototypes/prototype-07-finale-venue.jpg`

**Composition**
- Mandap/courtyard finale atmosphere  
- Hierarchy: **Goutham & Madhuri** → **P.M. Convention** → Near D-Mart, Seetharampur, Karimnagar  
- Keep **Get Directions** + **Add to Calendar** as discreet ceremonial controls (not SaaS buttons)  

**Prototype caveat**
- Generated frame shows “Friday Evening” — **incorrect**. Implementation must use **08:30 AM** only.

**Grounding assets**
- `backgrounds/finale/luxury-mandap-backdrop.webp`  
- `backgrounds/venue/wedding-archway.webp`

---

## Visual system (proposed)

| Do | Don’t |
| --- | --- |
| One strong focal point per scene | Large dark ovals |
| Distinct photographic world per chapter | Same cream section repeated |
| Maroon · gold · ivory · warm temple light | Generic purple / SaaS chrome |
| Text as inscription / stationery | Floating glass cards |
| Full-bleed ritual chapters | Tiny ritual thumbnails |
| Intentional camera / chapter transitions | Endless empty scroll |

---

## Prototype index

| Scene | File |
| --- | --- |
| Sacred blessings | `prototypes/prototype-02-sacred-blessings.jpg` |
| Family invitation | `prototypes/prototype-03-family-invitation.jpg` |
| Couple reveal | `prototypes/prototype-04-couple-reveal.jpg` |
| Rituals (hero still) | `prototypes/prototype-05-rituals.jpg` |
| Finale & venue | `prototypes/prototype-07-finale-venue.jpg` |

---

## Implementation gate

**Awaiting your approval of this visual direction.**

On approval, implement post-door redesign while:
- preserving Scene 1 doors  
- preserving verified copy + directions/calendar/audio  
- rolling forward from checkpoint `7950a4a`  

**Not approved automatically. Phase 12 not started.**
