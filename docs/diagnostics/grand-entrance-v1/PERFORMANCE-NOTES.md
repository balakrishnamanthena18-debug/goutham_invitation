# Performance Notes

- Living overlays use transform/opacity only (Motion + CSS).
- Closed-state dust enabled at quality-adaptive counts; low profile disables dust.
- Idle camera breath is a single GSAP tween; killed before the open timeline.
- Living overlays fade out as doors begin opening to reduce overdraw during 3D swing.
- Particle petal counts unchanged from prior entrance atmosphere profiles.
- Prefer **production** (`npm run build && npm start`) for reliable hydration QA — turbopack HMR WebSocket failures were observed in this environment and can leave a non-interactive SSR shell.

## Outstanding

- Optional SFX files still missing under `public/assets/audio/` (expected; events stay inert).
- Overlay blend strength/placement may need art-direction nudges after visual approval.
