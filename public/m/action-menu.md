# Action Menu

A row-actions dropdown (Edit, Duplicate, Archive, Delete by default) built on the Base UI `Menu`, for list and table rows.

## When to use

- Use it at the end of a row or card needing a small set of commands.
- Do not use it for navigation destinations, or for long option lists (use `sort-menu` / `view-menu`).

## Install

```tsx
import { ActionMenu } from "@kumi/ui/action-menu"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | ActionMenuItem[] | edit set | Rows: `id`, `label`, optional `icon`, `shortcut`, `destructive`, `disabled` |
| triggerLabel | string | Actions | Visible trigger text |
| ariaLabel | string | Open actions menu | Accessible name of the trigger |
| align | start \| center \| end | end | Menu alignment |
| onSelect | (id, item) => void | — | Fires on item choice; destructive items follow a separator |

## Accessibility

- The trigger exposes `aria-haspopup="menu"` / `aria-expanded`; items style hover/focus with `data-highlighted:` (never `data-active:`), with active-state equivalents for touch.
- Keyboard: `Enter`/`Space`/`ArrowDown` opens, arrows traverse, `Home`/`End` jump, typeahead jumps by label, `Enter`/`Space` activates, `Escape` closes and restores focus.
- Outside press dismisses the menu; at 390px the popup caps at `calc(100vw - 1.5rem)`, rows keep 44px touch targets, and long lists scroll inside with contained overscroll.

## Motion

- `s02-menu-in` on open and `s02-menu-out` on close, driven by `data-open` / `data-closed`; items stagger with `s02-list-in` and the exit accelerates on `--ease-exit`.
- Transform origin is anchored to the trigger side, and `prefers-reduced-motion` collapses everything to an instant state.

## Do / Don't

- Do keep destructive actions last and separated.
- Don't hide the only copy of a critical action here on touch layouts without a visible alternative.
