# Grand Entrance V1 — Visual Review

**Awaiting your approval.** Opening-only elevation. Post-door Illustrated V2C scenes unchanged.

## Evidence pack

| Item | Path |
|------|------|
| Full recording | `video/full-entrance-390.webm` |
| Idle motion proof (0s vs 2s) | `IDLE-BEFORE-VS-AFTER-2S.png` · `IDLE-MOTION-DIFF-0-VS-2S.png` |
| Door sequence strip | `DOOR-SEQUENCE-CONTACT.png` |
| Viewport contact sheet | `MOBILE-CONTACT-SHEET.png` |
| Frame stills | `frames/` |
| Door intermediates | `doors/` |
| Metrics | `metrics.json` (~19% pixels changed during idle 2s) |

## What to judge

1. Closed-door temple feels alive (garlands / bells / curtains / foliage / flames / petals / muggu / light).
2. Doors open inward with believable hinge motion.
3. Camera enters corridor, then hands off into Illustrated V2C Ganesha.
4. Button ceremonial shimmer feels restrained, not flashy.

## Checks

- lint ✅ · typecheck ✅ · build ✅  
- Playwright production recording ✅ (`finalPhase: entered`)  
- Safety checkpoint before work: `a18a632`

## Note

Use `npm run build && npm start` for reliable local interaction QA. Turbopack HMR websocket failures in this environment can leave a non-interactive SSR shell.
