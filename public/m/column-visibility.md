# Column Visibility

Table whose columns are toggled from a checkbox toolbar above the grid.

## When to use

- Use it for wide tables readers trim to the columns they care about.
- Do not use it for two or three columns — the toolbar costs more than it saves.

## Install

```tsx
import { ColumnVisibility } from "@kumi/ui/column-visibility"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| columns | ColumnVisibilityColumn[] | — | Set `hideable: false` to pin a column |
| rows | ColumnVisibilityRow[] | — | Rows with a stable `id` |
| hiddenKeys / defaultHiddenKeys | string[] | [] | Controlled or initial hidden columns |
| onHiddenKeysChange | (hiddenKeys) => void | — | Called on every toggle |
| caption / label | string | "Column visibility table" | Accessible table name |

The last visible column cannot be hidden; its checkbox is disabled.

## Variants

`variant: default | quiet`, `size: sm | md`.

## Accessibility

- Toggles are real checkboxes with column-specific labels, grouped with `role="group"`.
- Hidden columns leave the DOM entirely, so screen readers never announce them.
- The toolbar wraps on narrow screens; the table scrolls internally.

## Do / Don't

- Do pin the identifying column with `hideable: false`.
- Don't hide every useful column by default.

## Interaction

- Each column toggle is a 44px-tall row with hover tint, and a printed visible-count readout updates as columns change. Newly shown headers and cells fade in; status cells carry a coloured dot beside the printed status word.
