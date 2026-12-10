# View Menu

A radio dropdown switching a collection between list, cards, board and table layouts.

## When to use

- Use it above collections that support more than one presentation.
- Do not use it for filtering or sorting (use `sort-menu`).

## Install

```tsx
import { ViewMenu } from "@kumi/ui/view-menu"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| options | ViewMenuOption[] | list/cards/board/table | Layouts with optional `icon` and dotmatrix `meta` hint |
| value / defaultValue | string | first option | Controlled / initial layout id |
| onValueChange | (value, option) => void | — | Fires on layout choice |
| triggerLabel | string | View | Visible trigger prefix |
| align | start \| center \| end | start | Menu alignment |
| disabled / id / className | — | — | Trigger passthrough |

## Accessibility

- The trigger announces the current layout and exposes `aria-haspopup="menu"` / `aria-expanded`; radio items expose `menuitemradio` with checked state and style with `data-highlighted:` (never `data-active:`).
- Keyboard: `Enter`/`Space`/`ArrowDown` opens, arrows traverse, `Home`/`End` jump, typeahead jumps by label, `Enter`/`Space` selects, `Escape` closes and restores focus.
- Outside press dismisses the menu; at 390px the popup caps at `calc(100vw - 1.5rem)`, rows keep 44px touch targets, and long lists scroll inside with contained overscroll.
- Motion: `s02-menu-in` / `s02-menu-out` driven by `data-open` / `data-closed`, items stagger with `s02-list-in`; `prefers-reduced-motion` collapses to an instant state.

## Do / Don't

- Do show the active layout in the trigger.
- Don't offer a layout the data cannot render.
