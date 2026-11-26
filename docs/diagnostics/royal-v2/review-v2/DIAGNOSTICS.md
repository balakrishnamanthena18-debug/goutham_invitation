# Development Diagnostics Investigation

## Problems panel (~243 items)

Inspected:

| Check | Result |
| --- | --- |
| `npm run typecheck` (`tsc --noEmit`) | **Pass** — 0 errors |
| `npm run lint` (`eslint .`) | **Pass** — 0 errors / 0 warnings |
| Cursor `ReadLints` on `src/` | **No linter errors found** |

**Conclusion:** The ~243 Problems-panel items are **not** failing TypeScript or ESLint diagnostics from the project scripts. They are almost certainly editor-level suggestions / informational diagnostics (or stale/workspace-wide noise), not build blockers.

Do not dismiss blindly in the IDE UI — but they are **not** currently blocking `typecheck` or `lint`.

## Dev servers / ports

At investigation start:

| Port | Process | Action taken |
| --- | --- | --- |
| **3000** | `next-server` PID 4854 | **Kept** — single app server |
| **3001** | duplicate `next-server` PID 55315 | **Stopped** |
| **3011** | leftover `next-server` from prior QA | **Stopped** |
| **3002** | none listening | No action |

After cleanup: **only port 3000** listening for Next.

No new servers started for this review pack.
