# Audio Asset Requirements

Workspace status (Phase 04E): **`public/assets/audio/` contains only `.gitkeep` — no playable MP3s.**

Missing audio does **not** block Phase 04 completion or Phase 05. Full persistent soundtrack remains **Phase 13**. Place approved, appropriately licensed files at the paths below; `useEntranceAudio` will detect them via HEAD and wire events automatically. No mute control is shown while files are absent.

| Filename | Suggested style | Duration | Entrance event |
| --- | --- | --- | --- |
| `wedding-theme.mp3` | Nadaswaram, Veena, flute, soft percussion | 2–4 min, loopable | (Phase 13 continuous) |
| `temple-bell.mp3` | Antique brass temple bell | 2–4 s | `invitation-activation` |
| `door-opening.mp3` | Heavy wood + hinge | 1–3 s | `door-opening` |
| `ambient-temple.mp3` | Courtyard / birds ambience | 30–60 s | optional bed |
| `transition-chime.mp3` | Soft auspicious chime | 1–2 s | `doorway-revealed` |

Paths: `/assets/audio/<filename>`

## Playback policy

- Start only after the guest activates **Open the invitation**
- Handle rejected `play()` promises silently
- Show mute control **only** when at least one file is available
- Do not invent fake “playing” UI
- Phase 13 will own the global continuous soundtrack — keep this bus thin

## Licensing

Use original or appropriately licensed recordings only. Do not download commercial film music without approval.
