# Sort Menu

A radio dropdown for choosing a sort field plus ascending/descending direction, with the current state always visible in the trigger.

## When to use

- Use it above lists, tables and galleries that can be re-ordered.
- Do not use it for multi-select filtering (use `filter-sheet`).

## Install

```tsx
import { SortMenu } from "@kumi/ui/sort-menu"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| options | SortMenuOption[] | name/updated/size/priority | Fields with optional dotmatrix `meta` hint |
| value / defaultValue | string | first option | Controlled / initial field id |
| onValueChange | (value, option) => void | — | Fires on field choice |
| direction / defaultDirection | asc \| desc | asc | Controlled / initial direction |
| onDirectionChange | (direction) => void | — | Fires on direction choice |

## Accessibility

- Radio items expose `menuitemradio` with checked state; the trigger announces the full sort in its accessible name and exposes `aria-haspopup="menu"` / `aria-expanded`.
- Keyboard: `Enter`/`Space`/`ArrowDown` opens, arrows traverse, `Home`/`End` jump, typeahead jumps by label, `Enter`/`Space` selects, `Escape` closes and restores focus.
- Outside press dismisses the menu; at 390px the popup caps at `calc(100vw - 1.5rem)`, rows keep 44px touch targets, and long lists scroll inside with contained overscroll.
- Motion: `s02-menu-in` / `s02-menu-out` driven by `data-open` / `data-closed`, items stagger with `s02-list-in`; `prefers-reduced-motion` collapses to an instant state.

## Do / Don't

- Do keep the active sort visible in the trigger.
- Don't offer more than ~6 fields here — group or search beyond that.
