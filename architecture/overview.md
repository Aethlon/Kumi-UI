# Architecture overview — Kumi monorepo

Status: contract for the target monorepo layout. It supersedes layout
descriptions in older docs where they conflict. Visual rules stay in
[`../AGENTS.md`](../AGENTS.md) and [`../DESIGN-GUIDE.md`](../DESIGN-GUIDE.md);
this file owns the shape, ownership, and dependency direction.

## Repository shape

```
apps/
  docs/          public documentation site (consumer-facing)
  playground/    internal sandbox / visual QA harness — never shipped
packages/
  tokens/        design tokens (CSS): primitives, semantics, themes, system
  utils/         framework-free helpers (cn() and peers)
  hooks/         React hooks with no UI of their own
  icons/         Hugeicons wrappers (strokeWidth 1.2)
  ui/            one component per folder (see component-standard.md)
  blocks/        composed, product-shaped blocks built from ui only
  registry/      metadata → shadcn registry transform + validation
tooling/         shared build, lint, test, and release configuration
tests/           cross-package integration, visual, and registry smoke tests
architecture/    this contract set (8 documents)
```

## What each package owns

| Package | Owns | Must not own |
| --- | --- | --- |
| `tokens` | `--s02-*` primitives, semantic tokens, themes, radius/shadow/easing/duration system tokens | Components, hooks, JS logic |
| `utils` | Pure helpers (`cn()`, type guards, formatters) | React components, CSS, token values |
| `hooks` | Client hooks (`useTheme` peers, media, resize) | JSX, component styling |
| `icons` | Mapped Hugeicons wrappers from `@/lib/icons` contract | Composite controls, buttons |
| `ui` | Atomic/accessible components, one per folder | App routes, page sections, product data |
| `blocks` | Sections composed from `ui` (headers, forms, dashboards) | New primitives; forks of `ui` components |
| `registry` | Transform, validation, `llms.txt` generation | Runtime component code |
| `apps/docs` | Documentation site, MDX content, demos wiring | Library source |
| `apps/playground` | Scratch experiments, visual QA | Anything imported by a package |
| `tooling` | Shared configs (Vite, TS, lint, Playwright) | Product code |
| `tests` | Cross-package integration/visual/registry smoke suites | Source under test |

## Dependency ladder

Dependencies flow one way only:

```
tokens ──▶ utils ──▶ hooks ──▶ icons ──▶ ui ──▶ blocks ──▶ apps
```

Read `A ──▶ B` as "B may import A". Lower layers never import upward.
Production packages (`tokens`, `utils`, `hooks`, `icons`, `ui`, `blocks`)
never import from `apps/` — not in source, tests, examples, or types.
`apps/` may import everything; `registry/` reads metadata only (see
[package-boundaries.md](./package-boundaries.md)).

## Rules

| Rule | Consequence |
| --- | --- |
| Lower never imports upward | A need in a lower layer is solved in that layer or via a new lower package — never by reaching up |
| No package imports from `apps/` | Showcase/playground code is a consumer, never a dependency |
| One owner per concern | Tokens live in `tokens` even when only `ui` uses them today |
| Boundary changes are RFCs | See [package-boundaries.md](./package-boundaries.md#changing-a-boundary) |

## Related documents

| Document | Owns |
| --- | --- |
| [package-boundaries.md](./package-boundaries.md) | Import matrix, forbidden examples, enforcement |
| [component-standard.md](./component-standard.md) | Folder contract, registry metadata schema, definition of done |
| [design-system.md](./design-system.md) | Token layering, themes, typography, motion |
| [accessibility.md](./accessibility.md) | WCAG 2.2 AA contract per component family |
| [testing-standard.md](./testing-standard.md) | Test layers, naming, required evidence |
| [registry-standard.md](./registry-standard.md) | Metadata → shadcn registry transform and validation |
| [release-process.md](./release-process.md) | Changesets, semver, registry deploy, rollback |
