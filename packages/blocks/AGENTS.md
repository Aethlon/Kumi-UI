# AGENTS.md — Kumi · `packages/blocks`

Local rules for `packages/blocks`. Root [`../../AGENTS.md`](../../AGENTS.md)
and the [`architecture/`](../../architecture/overview.md) contract set win
on any conflict; this file only narrows them to this package.

## What a block is

A block is a composed, product-shaped section (e.g. a settings form, a
dashboard header, a composer shell) assembled **from `packages/ui`
components only**, plus foundations (`tokens`, `utils`, `hooks`, `icons`).
Blocks are the top production layer below `apps/`
([overview.md](../../architecture/overview.md#dependency-ladder)).

## Local rules

- **Compose `ui` only.** A block renders `ui` components; it never
  re-implements, forks, or restyles-around a primitive. If a needed
  behavior does not exist in `ui`, upstream it to `packages/ui` in its own
  PR first — do not grow a private primitive inside a block.
- **No app imports.** Nothing here imports from `apps/` or
  `packages/registry/`. Allowed: `ui` and foundations
  ([package-boundaries.md](../../architecture/package-boundaries.md)).
- **No product data baked in as types.** Props are data-in (items, values,
  callbacks); a block never fetches, reads `localStorage`, or hardcodes
  consumer routes. Routing/store concerns stay in `apps/`.
- **Same folder contract.** `<slug>/{<slug>.tsx, <slug>.variants.ts,
  <slug>.types.ts, <slug>.test.tsx, registry.json, index.ts,
  examples/*.tsx, docs/<slug>.mdx}` per
  [component-standard.md](../../architecture/component-standard.md).
  `registryDependencies` must list every `@kumi/*` ui item composed.
- **Examples mandatory, docs mandatory.** At least default + one edge-case
  example; docs state composition, required ui items, and keyboard/aria
  behavior inherited or added.
- **Accessibility does not dilute.** Composed focus order, heading order,
  and landmark structure are tested at the block level (axe + keyboard
  walkthrough); see [accessibility.md](../../architecture/accessibility.md)
  and [testing-standard.md](../../architecture/testing-standard.md).

## Not here

- New atomic primitives → `packages/ui/`
- App-specific pages, routes, data fetching → `apps/`
