# Board View

View-only kanban: staged columns with counts and compact cards. Cards do not drag in this component.

## When to use

- Use it to present pipeline state — triage, review, shipped — with per-column counts.
- Do not use it for editable drag-and-drop boards; keep cards as read models here.

## Install

```tsx
import { BoardView } from "@kumi/ui/board-view"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| columns | BoardColumn[] | — | Stages with `title`, `tone` and `cards` |
| selectedId / onSelect | string / (id, card, column) => void | — | Makes cards buttons and marks selection |
| emptyColumnLabel | string | No cards | Dashed placeholder copy for empty stages |

Card fields: `title`, `description`, `labels`, `meta`, `due`, `priority` (`low | normal | high | urgent`), `assignee` initials.

## Variants

`variant: default | quiet`, `size: sm | md | lg` (card padding).

## Accessibility

- Columns scroll horizontally on narrow screens and snap; each column is labelled with its count.
- Cards are native buttons when `onSelect` is set, with priority spelled out for assistive tech.
- Transitions use the snappy ease and collapse under `prefers-reduced-motion`.

## Do / Don't

- Do keep stages few and card titles short for the 390px scroll view.
- Don't rely on the priority flag colour alone — the flag is labelled.
