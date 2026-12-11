# Selectable Rows

Table rows with checkboxes, a select-all header checkbox, and a live selected count.

## When to use

- Use it for bulk actions over a short list: pick rows, see the count, act.
- Do not use it for single-choice picking (use a radio-style list).

## Install

```tsx
import { SelectableRows } from "@kumi/ui/selectable-rows"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| columns | SelectableRowsColumn[] | — | Column labels, kinds, and optional format/render |
| rows | SelectableRowsRow[] | — | Rows with a stable `id` |
| selectedIds / defaultSelectedIds | string[] | [] | Controlled or initial selection |
| onSelectionChange | (ids, row?) => void | — | Called with the next id list |
| caption / label | string | "Selectable rows" | Accessible table name |

## Variants

`variant: default | quiet`, `size: sm | md`.

## Accessibility

- Every checkbox carries a row-specific label; the header checkbox reports indeterminate state.
- The count is `aria-live="polite"` and the clear action appears only when something is selected.
- Selected rows use `data-state="selected"` tinting, never colour alone (the checkbox shows state).

## Motion

- Selection changes tint the row with a 150ms `--ease-snappy` tween; the clear action fades in and is a 44px target.
- Status tones sit on a dot beside the printed word, never colour alone.
- `prefers-reduced-motion` collapses every transition to the instant end state.

## Do / Don't

- Do keep row ids stable across renders.
- Don't use it for editable cells — selection only.
