# Package boundaries

The import contract for the monorepo. Violating it is a review-blocking
defect, not a style preference. The ladder is defined in
[overview.md](./overview.md#dependency-ladder).

## Enforcement table

| Importer | May import | Must never import |
| --- | --- | --- |
| `tokens` | nothing (CSS custom properties only) | any package, any app |
| `utils` | `tokens` (types/values only, if needed) | `hooks`, `icons`, `ui`, `blocks`, `apps`, `registry` |
| `hooks` | `tokens`, `utils` | `icons`, `ui`, `blocks`, `apps` |
| `icons` | `tokens`, `utils`, `hooks` | `ui`, `blocks`, `apps` |
| `ui` | `tokens`, `utils`, `hooks`, `icons` | `blocks`, `apps`, `registry` |
| `blocks` | `ui` and all foundations (`tokens`, `utils`, `hooks`, `icons`) | `apps`, `registry` |
| `registry` | `ui`/`blocks` metadata files only (`registry.json`) | runtime component code, `apps`, any package source |
| `apps/docs`, `apps/playground` | everything | — (top of ladder) |
| `tooling` | config only; no package source imports | `ui`/`blocks` runtime code |
| `tests` | everything, as a consumer | — (top of ladder) |

## Forbidden examples

| Example | Why it is forbidden |
| --- | --- |
| `packages/ui/button/button.tsx` imports a block or app page | Upward import; creates a cycle and makes `ui` unpublishable alone |
| `packages/tokens` imports `ui` for a color used by a component | Tokens own values; components consume them, never the reverse |
| `packages/icons` renders a `Button` around an icon | Icons are leaves; composition belongs in `ui` |
| A `ui` example imports from `apps/playground` | Packages never depend on apps, even in examples/tests/docs |
| `blocks` redefines a primitive instead of composing `ui` | Duplicated primitive = two APIs, two a11y contracts |
| `registry` imports component source to build output | Registry consumes metadata only; source is read as files to copy, never executed/imported |
| A hook imports a component to read its context | Hooks sit below `ui`; expose state via `utils`/hook APIs instead |

## How to check

Local grep (run from repo root; adapt paths as packages land):

```bash
# upward or app imports inside production packages
rg "from ['\"][^'\"]*(apps/|packages/blocks|packages/registry)" packages/ui packages/icons packages/hooks packages/utils packages/tokens
rg "from ['\"][^'\"]*apps/" packages/ui packages/blocks packages/icons packages/hooks packages/utils packages/tokens

# any cross-package import outside the allowed matrix (manual review of hits)
rg -n "from ['\"]@kumi/" packages/
```

CI rule:

- A boundary check runs in CI on every PR: it fails the build on any import
  matching the forbidden patterns above, and on any new cross-package
  dependency not declared in the importing package's `package.json`.
- Waivers are not inline comments. A needed exception goes through the RFC
  process below in the same PR that adds the import.

## How to check

`node tooling/scripts/check-boundaries.mjs` (`npm run boundaries`) scans every package and app source and exits 1 with `file:line specifier`. CI runs it on every push and pull request, alongside `tests/architecture.test.tsx`, which enforces the per-folder component contract.

## Changing a boundary

1. Add an RFC document in `architecture/` (name: `rfc-<slug>.md`) stating the
   proposed importer → importee edge, the reason alternatives fail, and the
   blast radius.
2. Update the enforcement table in this file in the same PR.
3. Land the RFC, the table change, and the code change in **one PR** — no
   boundary change ships ahead of its documentation.
4. If the change alters published dependencies, add a changeset (see
   [release-process.md](./release-process.md)).
