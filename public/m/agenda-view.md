# Agenda View

Day-blocked schedule of timed items with tone bars, status badges and optional selection.

## When to use

- Use it for calendars, run-of-show lists and day plans where time order matters.
- Do not use it for a month grid (use `calendar-view`) or for task stages (use `board-view`).

## Install

```tsx
import { AgendaView } from "@kumi/ui/agenda-view"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| days | AgendaDay[] | — | Grouped days; each renders a day block with header and count |
| items | AgendaItem[] | — | Flat alternative rendered under `todayLabel` |
| selectedId / onSelect | string / (id, item) => void | — | Makes rows buttons and marks the selected item |
| emptyTitle / emptyDescription | string | Nothing scheduled | Empty state copy |

Item fields: `title`, `start`, `end`, `location`, `description`, `tone`, `status` (`upcoming | live | done | needs-you`), `meta`.

## Variants

`variant: default | quiet`, `size: sm | md | lg` (row density).

## Accessibility

- Rows are native buttons when `onSelect` is set; the selected row carries `aria-current`.
- Times and IDs use dotmatrix type; tone is never the only signal (status text is spelled out).
- Hover transitions use the snappy ease and collapse under `prefers-reduced-motion`.

## Do / Don't

- Do keep one day per block and times in a consistent format.
- Don't encode meaning with tone colour alone.
