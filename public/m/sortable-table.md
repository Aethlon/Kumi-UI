# Sortable Table

Table whose headers sort the rows, with `aria-sort` reporting the active column and direction.

## When to use

- Use it for read-only lists where readers need to reorder by a column.
- Do not use it when sorting must combine with search or paging (use `data-table`).

## Install

```tsx
import { SortableTable } from "@kumi/ui/sortable-table"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| columns | SortableTableColumn[] | — | Set `sortable: true` per sortable column |
| rows | SortableTableRow[] | — | Rows with a stable `id` |
| sortKey / defaultSortKey | string \| null | null | Controlled or initial sort column |
| sortDirection / defaultSortDirection | "asc" \| "desc" | "asc" | Sort direction |
| onSortChange | (key, direction) => void | — | Called on every header click |
| caption / label | string | "Sortable table" | Accessible table name |

Numbers sort numerically; other values sort with locale, numeric-aware comparison.

## Variants

`variant: default | quiet`, `size: sm | md`.

## Accessibility

- Sortable headers are native buttons; the `<th>` carries `aria-sort="ascending | descending | none"`.
- The active header shows a chevron and full-strength text; inactive sortable headers are dimmed.
- Focus rings are always visible.

## Do / Don't

- Do mark only genuinely sortable columns `sortable`.
- Don't sort on formatted strings when a numeric value is available.
