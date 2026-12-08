# Registry standard

How internal component metadata becomes the published shadcn registry.
Generated output is never hand-edited (see
[`../packages/registry/AGENTS.md`](../packages/registry/AGENTS.md)).

## Pipeline

```
packages/ui/<slug>/registry.json ──┐
packages/blocks/<slug>/registry.json┴─▶ transform ──▶ registry.json (root index)
                                                     ├─▶ public/r/<name>.json  (per item)
                                                     └─▶ public/llms.txt
```

Consumers add the registry once (`@kumi` →
`https://kumi.aethlon.xyz/r/{name}.json`) and install single items with the
shadcn CLI. The npm package is the alternative channel; both ship the same
component source.

## Transform rules

| Step | Rule |
| --- | --- |
| Source of truth | Per-component `registry.json` in `packages/ui/<slug>/` and `packages/blocks/<slug>/` (schema: [component-standard.md](./component-standard.md)) |
| File inclusion | `<slug>.tsx`, `<slug>.variants.ts`, `<slug>.types.ts` ship; tests, examples, and docs do not (unless a future RFC adds them) |
| Dependency inference | Declared `dependencies` are emitted as npm deps; a scan of imports cross-checks them — undeclared imports fail validation |
| Registry dependencies | Declared `registryDependencies` (`@kumi/*`) are emitted verbatim and must resolve to real items |
| Import rewriting | Internal aliases (`@kumi/ui`, package-relative paths) are rewritten to consumer paths (`@/components/ui/<slug>`, `@/lib/utils`, `@/lib/icons`) at transform time — source files never contain consumer paths |
| Item naming | Registry item `name` equals the folder slug and the metadata `name` |
| `llms.txt` | Generated from validated metadata, sorted by category then title; one entry per item with name, title, description, install command |

## Validation rules (build fails on any violation)

| Check | Failure |
| --- | --- |
| Schema | Metadata does not match the schema in component-standard.md |
| File exists | A declared/shipped source file is missing from the folder |
| Name match | `registry.json` `name` ≠ folder slug, or item name collides with another item |
| Dependencies resolvable | A `registryDependencies` entry has no matching item; an npm dep is not in the allowlist of declared deps |
| No app imports | Any shipped file imports from `apps/` or `apps/playground` (boundary rule) |
| No absolute/internal paths | Shipped files contain repo-absolute paths or unrewritten internal aliases |
| Capabilities shape | Any `capabilities.*` flag is missing or non-boolean |
| Version | `version` is not valid semver or drifts from the package version at release time |

## Versioning

- `registry.json` per component carries the item `version`; it is bumped by
  changesets together with the package (see
  [release-process.md](./release-process.md)).
- A registry-only change (metadata, docs metadata, `llms.txt` content) still
  redeploys the registry; it does not require an npm publish.
- Published item URLs are immutable per version: never rewrite history of a
  shipped `public/r/<name>.json` in place — ship a new version instead.

## Consuming-side contract

First-time setup items (`system02` tokens, `utils`, `icons`) are installed
once per consumer project. Components declare what they need in
`registryDependencies`; the transform never silently upgrades a consumer's
existing files.
