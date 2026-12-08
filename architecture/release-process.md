# Release process

Changesets drive versioning for both channels: the npm package and the
shadcn registry at `kumi.aethlon.xyz`. One release, two artifacts.

## Changesets workflow

| Step | Action |
| --- | --- |
| 1. In the feature/fix PR | Add a changeset (`.changeset/<slug>.md`): packages touched, bump type, consumer-facing summary |
| 2. Merge to `main` | Changeset sits unreleased until the next version PR |
| 3. Version PR | Maintainer runs the changeset version step: bumps `package.json` versions + per-item `registry.json` versions, updates `CHANGELOG.md` |
| 4. Tag | Tag the version commit (`vX.Y.Z`) |
| 5. Publish | npm publish + registry deploy (below), in that order |
| 6. Verify | Smoke-install the registry item in a clean fixture project |

## Semver rules

| Change | Bump (≥1.0.0) | Bump (0.x, current) |
| --- | --- | --- |
| Breaking API (removed/renamed prop, variant, export; changed default behavior) | major | minor, flagged **Breaking** in the changelog |
| New component or new public API (registry item added) | minor | minor |
| Fix, styling, docs-metadata-only | patch | patch |
| Internal refactor, no public surface change | patch (or none, if unpublished) | patch (or none) |

Packages version together during 0.x. Individual registry items carry the
`version` from their metadata, synced at release time — never hand-bumped
per item outside the changeset flow.

## npm publish

1. Clean tree on the tagged commit; `npm install` (this repo is
   npm-managed — see root `AGENTS.md`).
2. `typecheck`, `lint`, `test`, and `build:lib` all pass; confirm
   `dist/index.css` contains the classes for new/changed components.
3. Publish `@kumi/ui` (tarball ships `dist/` only).
4. Verify: install the new version into a scratch project, import styles
   and one component, confirm it renders.

## Registry deploy (Cloudflare)

1. Run the registry build: metadata → root `registry.json`, per-item
   `public/r/*.json`, and `llms.txt` (see
   [registry-standard.md](./registry-standard.md)). Validation must pass.
2. Deploy the Cloudflare worker serving `kumi.aethlon.xyz` with the fresh
   registry output.
3. Smoke-test the live URLs, e.g. `https://kumi.aethlon.xyz/r/button.json`
   returns the new version, and `npx shadcn@latest add @kumi/button`
   succeeds in a clean fixture.
4. Confirm `https://kumi.aethlon.xyz/llms.txt` lists the new/changed items.

## Rollback

| Artifact | Rollback |
| --- | --- |
| npm | Never delete or reuse a version. `npm deprecate` the bad version with a pointer, then publish a patch revert as a new version |
| Registry | Redeploy the previous tagged registry build on the worker; then ship the revert as a new version via changeset |
| Both | Announce in the changelog entry for the revert version; do not silently rewrite a shipped version |

## Changelog format

Generated from changesets; edited only for wording, never restructured.

```md
## 0.2.0

### Minor Changes

- Added `stepper` component (@kumi/stepper). Keyboard: arrows + Home/End.

### Breaking Changes

- **BREAKING** `button` prop `loading` renamed to `pending`. Codemod: …

### Patch Changes

- Fixed focus return in `dialog` when closed during exit animation.
```
