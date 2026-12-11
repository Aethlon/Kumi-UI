# Detail Rows

Table rows where selecting a row shows its detail in a panel below the grid.

## When to use

- Use it for master-detail browsing: scan rows, click one, read its detail underneath.
- Do not use it for inline expansion inside the grid (use `expandable-rows`).

## Install

```tsx
import { DetailRows } from "@kumi/ui/detail-rows"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| columns | DetailRowsColumn[] | — | Column labels, kinds, and optional format/render |
| rows | DetailRowsRow[] | — | Rows with a stable `id` |
| selectedId / defaultSelectedId | string \| null | null | Controlled or initial selected row |
| onRowSelect | (row, id) => void | — | Called on row or Details button click |
| renderDetail | (row) => ReactNode | column list | Custom detail content |
| caption / label | string | "Detail rows" | Accessible table name |

Row fields are `string | number` values keyed by column `key`; `kind: "mono" | "number" | "status"` styles the cell.

## Variants

`variant: default | quiet`, `size: sm | md`.

## Accessibility

- Each row has a labelled Details button (`aria-pressed` on the active row) and rows are clickable.
- The detail panel is `aria-live="polite"` so selection changes are announced.
- IDs and numbers use the dotmatrix face; status always has text, never colour alone.

## Do / Don't

- Do keep detail content short — it sits below the table, not in a modal.
- Don't nest interactive tables inside `renderDetail`.

## Interaction upgrade

- The detail panel reveals with a staged `grid-rows: 0fr -> 1fr` + opacity tween (300ms, `--ease-smooth`) and exposes `data-open`; the Details button is a 44px target. Status badges pair a reactive dot with the printed word. The example autoplays row selection every 2.6s until interacted with.
