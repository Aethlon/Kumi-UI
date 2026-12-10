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
| onSelect | (id, item) => void | — | Fires on activation |
| align / side | enum | end / bottom | Menu placement |

## Accessibility

- The trigger is a real button exposing `aria-haspopup="menu"` / `aria-expanded`; items style hover/focus with `data-highlighted:` (never `data-active:`), with active-state equivalents for touch.
- Keyboard: `Enter`/`Space`/`ArrowDown` opens, arrows traverse, `Home`/`End` jump, typeahead jumps by label, `Enter`/`Space` activates, `Escape` closes and restores focus.
- Outside press dismisses the menu; at 390px the popup caps at `calc(100vw - 1.5rem)`, rows keep 44px touch targets, and long lists scroll inside with contained overscroll.
- Motion: `s02-menu-in` / `s02-menu-out` driven by `data-open` / `data-closed`, items stagger with `s02-list-in`; `prefers-reduced-motion` collapses to an instant state.

## Do / Don't

- Do use it for secondary row/card actions behind a single ellipsis.
- Don't use it for primary actions the user needs at a glance.
