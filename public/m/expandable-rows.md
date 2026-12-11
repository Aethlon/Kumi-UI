# Expandable Rows

Table rows with a chevron toggle that reveals a spanning sub-row beneath the row.

## When to use

- Use it when extra detail belongs directly under its row in the grid.
- Do not use it for a detail panel below the whole table (use `detail-rows`).

## Install

```tsx
import { ExpandableRows } from "@kumi/ui/expandable-rows"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| columns | ExpandableRowsColumn[] | — | Column labels, kinds, and optional format/render |
| rows | ExpandableRowsRow[] | — | Rows with a stable `id` |
| expandedIds / defaultExpandedIds | string[] | [] | Controlled or initial expanded rows |
| onExpandedChange | (ids, row, expanded) => void | — | Called on every toggle |
| renderExpanded | (row) => ReactNode | column list | Custom sub-row content |
| caption / label | string | "Expandable rows" | Accessible table name |

## Variants

`variant: default | quiet`, `size: sm | md`.

## Accessibility

- The chevron is a native button with `aria-expanded` and `aria-controls` pointing at the sub-row region.
- Chevron rotation is an eased tween and collapses under `prefers-reduced-motion`.
- Sub-rows reveal through a staged `grid-template-rows` 0fr -> 1fr tween and stay mounted for the exit tween before unmounting hidden and inert; status cells carry a reactive dot beside the printed word.
- IDs and numbers use the dotmatrix face.

## Do / Don't

- Do keep sub-row content to a few lines; long content belongs in a detail panel.
- Don't put focusable controls in the sub-row without a clear tab path.
