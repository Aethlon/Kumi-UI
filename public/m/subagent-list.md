# Subagent List

A flat, scannable roster of spawned subagents: sigil, name, task, run id, progress and status pill per row, with single-select behaviour. Use it when hierarchy depth does not matter.

## When to use

- Use it for spawn results, run sidebars and dashboards listing parallel children.
- Do not use it to show parent→child lineage (use `DelegationChain`) or nested indentation (use `ChildRunRow`).

## Install

```tsx
import { SubagentList } from "@kumi/ui/subagent-list"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | SubagentListItem[] | — | Rows with `id`, `name`, `task`, `status`, optional `progress`/`runId` |
| title / subtitle | string | "Subagents" | Header copy; subtitle defaults to running/total counts |
| emptyLabel | string | "No subagents spawned yet." | Shown when `items` is empty |
| selectedId | string | first item | Controlled selection |
| onSelect | (item) => void | — | Fires when a row is chosen |
| variant / size | cva | default / md | Matte card or `quiet`; size `sm` \| `md` \| `lg` |

## Accessibility

- Rows are buttons with `aria-pressed` and a visible focus ring; keyboard users tab through them in order.
- Progress is announced as plain dotmatrix text next to each row.
- The roster staggers in once on mount; selection, hover and press states tween over 200ms (`--ease-snappy`) and the status pill replays a short entrance on change.
- Rows keep a 44px touch height; motion collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep task strings short enough to truncate gracefully at 390px.
- Don't put destructive stop actions on every row — confirm in a detail view instead.
