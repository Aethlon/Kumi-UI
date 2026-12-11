# Density Table

Table with a compact/comfortable switch that changes cell padding.

## When to use

- Use it when readers trade breathing room for rows on screen.
- Do not use it when density is fixed by the layout (use `compact-table`).

## Install

```tsx
import { DensityTable } from "@kumi/ui/density-table"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| columns | DensityTableColumn[] | — | Column labels, kinds, and optional format/render |
| rows | DensityTableRow[] | — | Rows with a stable `id` |
| density / defaultDensity | "compact" \| "comfortable" | "comfortable" | Controlled or initial density |
| onDensityChange | (density) => void | — | Called on every switch |
| caption / label | string | "Density table" | Accessible table name |

The active density is exposed as `data-density` on the root.

## Variants

`variant: default | quiet`, `density: compact | comfortable`.

## Accessibility

- The switch is a labelled button group; the active button carries `aria-pressed`.
- Padding changes are instant layout, with no animated motion to reduce.

## Do / Don't

- Do default to comfortable for reading-heavy tables.
- Don't set density as a variant and a prop at once — the prop wins.

## Interaction upgrade

- Density switches are 44px targets with press feedback; density itself changes padding instantly (no layout animation). Status badges pair a reactive-hue dot with the printed status word. The example autoplays the density toggle every 2.6s until interacted with.
