# Activity Panel

A filterable activity feed with kind dots, actors, and dotmatrix timestamps.

## When to use

- Use it for a compact audit or team activity feed with quick filters.
- Do not use it for chat threads; use a message list instead.

## Install

```tsx
import { ActivityPanel } from "@kumi/ui/activity-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | Activity | Feed heading |
| items | ActivityPanelItem[] | - | Kind, actor, action, dotmatrix time, unread |
| onItemClick | (item) => void | - | Row activation |
| emptyLabel | string | No activity yet. | Empty/filtered state copy |
| variant / size | enum | default / md | Panel chrome and text size |

## Accessibility

- Triggers are real buttons with visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`) where a custom control is used.
- Keyboard: Tab reaches interactive rows, Enter/Space activates, Escape closes overlays and returns focus (Base UI).
- Motion is an eased pop/menu tween only (`s02-pop-in`/`s02-pop-out`) and collapses under `prefers-reduced-motion`.
- Panels cap width at `calc(100vw - 2rem)` so they stay usable at 390px.

## Do / Don't

- Do use it for a compact audit or team activity feed with quick filters.
- Don't use it for chat threads; use a message list instead.
