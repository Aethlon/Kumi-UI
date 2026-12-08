# @kumi/blocks

Composed, product-shaped blocks built from [`@kumi/ui`](../ui/AGENTS.md)
components. Blocks are consumed like components — npm package or shadcn
registry — but each one is a ready-made section, not an atomic primitive.
Architecture: [`architecture/overview.md`](../../architecture/overview.md).

## Rules in one screen

| Rule | Meaning |
| --- | --- |
| Compose `ui` only | Blocks render `@kumi/ui` components and foundations; they never fork a primitive |
| No app imports | Nothing here imports from `apps/`; routing, fetching and storage stay in the app |
| Data in, events out | Props are data + callbacks; no fetching, storage, or routing inside a block |
| Registry-complete | Every block declares its composed `@kumi/*` items in `registryDependencies` |

## Layout

Blocks live flat under `packages/blocks/src/`, one folder per block, re-exported
from `packages/blocks/src/index.ts`:

```
packages/blocks/
  src/
    index.ts                  public barrel — export * from "./<block>"
    <block>/                  one folder per block, flat (no nesting)
      <block>.tsx             composition of @kumi/ui components
      <block>.types.ts        props — data in, callbacks out
      <block>.variants.ts     layout variants only (density, columns)
      <block>.test.tsx        composition + keyboard tests
      registry.json           metadata; registryDependencies = composed ui items
      index.ts                folder barrel
      examples/<block>.tsx    default + one edge case
      docs/<block>.mdx        composition, required ui items, a11y notes
```

`node tooling/scripts/scaffold-component.mjs` scaffolds **`packages/ui`
components only**. Blocks are authored by hand but follow the same folder shape
under `packages/blocks/src/<block>/`.

## Usage

```tsx
import "@kumi/ui/styles.css"
import { ExampleBlock } from "@kumi/blocks"

export default function Page() {
  return <ExampleBlock title="Settings" />
}
```

Or copy-in via the registry — the block's `registryDependencies` pull the
`ui` items it composes:

```bash
npx shadcn@latest add @kumi/<block>
```

## Contributing

Follow `packages/blocks/AGENTS.md` and
[component-standard.md](../../architecture/component-standard.md). A block
that needs new primitive behavior upstreamed to `packages/ui` lands that
change first, in its own PR.
