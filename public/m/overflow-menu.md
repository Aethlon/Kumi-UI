# Overflow Menu

An ellipsis icon button opening a compact dropdown of secondary actions.

## When to use

- Use it for secondary row/card actions behind a single ellipsis.
- Do not use it for primary actions the user needs at a glance.

## Install

```tsx
import { OverflowMenu } from "@kumi/ui/overflow-menu"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | OverflowMenuItem[] | Rename/Duplicate/Share/Delete | Actions; destructive items render below a separator |
| ariaLabel | string | More actions | Icon button accessible name |
| onSelect | (id, item) => void | - | Fires on activation |
| align / side | enum | end / bottom | Menu placement |

## Accessibility

- Triggers are real buttons with visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`) where a custom control is used.
- Keyboard: Tab reaches interactive rows, Enter/Space activates, Escape closes overlays and returns focus (Base UI).
- Motion is an eased pop/menu tween only (`s02-pop-in`/`s02-pop-out`) and collapses under `prefers-reduced-motion`.
- Panels cap width at `calc(100vw - 2rem)` so they stay usable at 390px.

## Do / Don't

- Do use it for secondary row/card actions behind a single ellipsis.
- Don't use it for primary actions the user needs at a glance.
