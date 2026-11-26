# Wedding Rituals Guide

Cultural storytelling section for Telugu wedding customs. **Not** a confirmed event schedule.

## Guest experience

1. Section intro — THE BEAUTY OF OUR TRADITIONS / వివాహ సంప్రదాయాలు / Sacred Wedding Rituals  
2. Short disclaimer that rituals and order are unconfirmed  
3. Optional prev/next + dot navigator (scrolls to ritual anchors; does not lock vertical scroll)  
4. Four enabled ritual scenes in config order  
5. Soft Phase 10 cue (“Be a part of our celebration”) without a live venue link  

## Ritual content rules

- Keep copy in `src/config/wedding-rituals.ts`  
- Toggle `enabled` / `order` without rewriting components  
- Do not invent muhurtham times, vows, or family-specific ceremony claims  
- Saptapadi step labels are thematic interpretations, not authoritative vow text  

## Optional ritual

`arundhati-darshanam` ships disabled. Enable only when a suitable asset exists and families confirm the tradition belongs in this invitation.

## Accessibility

- Semantic headings and Telugu `lang` via `TeluguText`  
- Ritual artwork `alt` text for photographic plates; decorative symbolic treatments labeled  
- Keyboard-accessible navigator  
- `prefers-reduced-motion`: static artwork, no rice shower, steps still visible  

## Events (audio-ready)

| Event | When |
| --- | --- |
| `wedding:ritual-entered` | Ritual article enters viewport (once) |
| `wedding:talambralu-revealed` | Rice shower starts |
| `wedding:saptapadi-revealed` | Saptapadi scene active |
