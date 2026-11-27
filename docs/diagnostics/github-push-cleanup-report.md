# GitHub push cleanup report — 27 Nov 2026

## Backup

- Path: `/Users/balakrishna/goutham_maduri_wedding_git_backup_20261127_124352`
- Includes full working tree + `.git` history (pre-rewrite)

## Removed from history

| Path | Size | Reason |
|------|------|--------|
| `docs/diagnostics/final-visual-review.zip` | 104.6 MB | Over GitHub 100 MB limit |
| `docs/diagnostics/phase-11-refinement.zip` | 63.8 MB | Large disposable diagnostic archive |
| `docs/diagnostics/phase-11-final-polish.zip` | 62.1 MB | Large disposable diagnostic archive |

Method: `git filter-repo --invert-paths` (history rewritten; old commit hashes invalid)

## Preserved

- Production source (`src/`), configs, `README.md`, `package.json`
- Wedding media under `public/wedding/` (including illustrated intro plate)
- Diagnostic reports / PNGs / non-ZIP evidence under `docs/diagnostics/`

## `.gitignore` additions

- `/docs/diagnostics/**/*.zip`
- Disposable diagnostic `video/*.webm` dumps
- Does **not** ignore production media under `public/`

## Verification

- Lint ✅ · Typecheck ✅ · Build ✅
- No blobs ≥ 100 MB remain in history
- Remote was empty before push → normal `git push -u origin main` (HTTP/1.1)

## Push

- Remote: `https://github.com/balakrishnamanthena18-debug/goutham_invitation.git`
- Branch: `main` → `origin/main`
- HEAD: `086bfcbcba97f5337ea83981fa032990f377d7e9`
- ZIP absent on GitHub (404); README / intro component / plate present (200)
