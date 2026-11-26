# Couple Reveal — final correction review

**Production design:** NOT approved  
**Scope:** Couple Reveal only  

## Typography

- Restored left-composition stacked hierarchy: `Goutham` / `&` / `Madhuri`
- Large mobile-readable display size
- Centered in the upper arch/sky pocket
- Removed bottom Telugu translucent strip
- Removed garland decorative overlay (was cluttering the title)

## Motion

Cinematic Couple sequence:

1. Architecture camera push-in (timed scale settle ~4.2s)
2. Independent petal layer
3. Staggered name reveal (~0.55s / 0.85s / 1.1s)
4. Deepam flame overlays + atmosphere
5. Settle

No couple body distortion.

## Evidence

| Item | Path |
| --- | --- |
| 0–4s strip | `COUPLE-MOTION-0-TO-4S.png` |
| Timed frames | `couple-0s.png` … `couple-4s.png` |
| Pixel deltas | `motion-diff.json` |
| Normal-speed video | `video/*.webm` |

Mean absolute frame deltas (non-zero → motion present):

- 0→1s: ~14.7
- 1→2s: ~22.6 (name stagger completes)
- 2→3s: ~11.1
- 3→4s: ~14.2

## Exit 137 note

Prior exit-137 events were from explicit `kill -9` during port-3000 restarts (SIGKILL), not proven OOM. An orphan `next-server` on `:3010` was stopped. Current single listener: `:3000`.
