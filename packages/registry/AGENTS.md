# AGENTS.md — Kumi · `packages/registry`

Local rules for `packages/registry`. The contract is
[`architecture/registry-standard.md`](../../architecture/registry-standard.md);
this file is the working rule for agents and contributors.

## The one rule

**Never hand-edit generated manifests.** The generated outputs — root
`registry.json`, `public/r/<name>.json`, and `llms.txt` — are build
artifacts committed for publishing, never authored.

## Where changes go instead

| To change… | Edit | Then |
| --- | --- | --- |
| A component's registry metadata | `packages/ui/<slug>/registry.json` (or `packages/blocks/<slug>/registry.json`) | Rebuild the registry; commit generated output in the same PR |
| The transform (inference, rewriting, validation) | the transform code in this package | Rebuild; confirm diffs in generated output match the intended transform change |
| `llms.txt` content per item | the item's `registry.json` fields (title/description/tags) | Rebuild; the listing regenerates |

## Rules

- `packages/registry/` consumes **metadata only**. It never imports runtime
  component code from `ui`/`blocks` and never imports from `apps/`
  ([package-boundaries.md](../../architecture/package-boundaries.md)).
- Source files are read as files to copy/transform. Import rewriting to
  consumer paths happens here, at build time — never by editing source to
  contain consumer paths.
- A PR that changes generated output must include the source/metadata (or
  transform) change that produced it. Generated-only diffs are rejected.
- Validation failures (missing file, unresolvable dependency, app import,
  schema violation) block the build — fix the source metadata, do not
  special-case the output.
- Versions move via changesets only
  ([release-process.md](../../architecture/release-process.md)). Never
  hand-bump a version in generated output.
