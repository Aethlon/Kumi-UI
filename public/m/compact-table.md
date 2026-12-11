# Compact Table

A fixed dense table preset: tight rows, small type, and a row count. No switch.

## When to use

- Use it for dense dashboards and side panels where rows must pack tightly.
- Do not use it when readers need comfortable reading density (use `density-table`).

## Install

```tsx
import { CompactTable } from "@kumi/ui/compact-table"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| columns | CompactTableColumn[] | — | Column labels, kinds, and optional format/render |
| rows | CompactTableRow[] | — | Rows with a stable `id` |
| showCount | boolean | true | Show the dotmatrix row count footer |
| caption / label | string | "Compact table" | Accessible table name |

The root always carries `data-density="compact"`.

## Variants

`variant: default | quiet`, `size: sm | md` (md relaxes padding slightly; sm is the dense preset).

## Accessibility

- Dense rows stay at least 32px tall for hit targets; nothing interactive is crammed below that.
- The table scrolls horizontally inside its container at narrow widths.
- Counts use the dotmatrix face.

## Do / Don't

- Do keep columns few — dense tables punish width.
- Don't shrink below the preset with custom padding overrides.

## Interaction

- Rows fade in on mount with a stagger capped at 270ms, and the row count re-pops when it changes. Status cells pair a coloured dot (emerald/amber/rose) with the printed status word.
