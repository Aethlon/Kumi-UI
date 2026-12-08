# AGENTS.md — Kumi · `packages/ui`

Local rules for `packages/ui`. Root [`../../AGENTS.md`](../../AGENTS.md)
(design law, tokens, typography, motion) and the
[`architecture/`](../../architecture/overview.md) contract set win on any
conflict; this file only narrows them to this package.

## Local rules

- **One component per folder.** `packages/ui/<slug>/` holds exactly one
  component slug. No flat component files at the package root, no second
  component hidden in another component's folder.
- **No app imports.** Nothing in `packages/ui/` — source, tests, examples,
  or docs — imports from `apps/`, `packages/blocks/`, or `packages/registry/`.
  Allowed imports: foundations only (`tokens`, `utils`, `hooks`, `icons`).
  See [package-boundaries.md](../../architecture/package-boundaries.md).
- **Examples mandatory.** Every component ships at least two runnable
  examples in `examples/*.tsx`: default usage plus one edge case.
- **`registry.json` required.** Every folder carries validated metadata
  per [component-standard.md](../../architecture/component-standard.md).
  A folder without it does not ship.
- **Folder contract is exact.** `<slug>.tsx`, `<slug>.variants.ts`,
  `<slug>.types.ts`, `<slug>.test.tsx`, `registry.json`, `index.ts`,
  `examples/*.tsx`, `docs/<slug>.mdx` — see component-standard.md for what
  goes in each file and the definition of done (15 items).
- **Tokens only.** Semantic/system tokens; never primitives, hex, palette
  utilities, or `dark:` variants. Icons via `packages/icons`, Hugeicons
  `strokeWidth={1.2}`. No `font-bold`. No spring physics.
- **Accessibility is part of the component.** WCAG 2.2 AA, keyboard
  contract, axe-core clean — [accessibility.md](../../architecture/accessibility.md).

## Adding a component here

1. Create `packages/ui/<slug>/` per the folder contract.
2. Export from the folder `index.ts` only; add no cross-folder re-exports.
3. Run the package checks (root commands): typecheck, lint, tests, and
   library build must pass before review.

## Not here

- Page sections and product compositions → `packages/blocks/`
- New primitives a component needs → upstream to the owning foundation
  package (`tokens`/`utils`/`hooks`/`icons`), never a local fork.
