# Kebab Menu

An icon-only vertical-overflow dropdown for compact row and card actions, built on the Base UI `Menu` primitive.

## When to use

- Use it for secondary row/card actions behind a single ellipsis.
- Do not use it for primary actions or navigation destinations.

## Install

```tsx
import { KebabMenu } from "@kumi/ui/kebab-menu"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | KebabMenuItem[] | Edit/Share/Archive/Delete | Entries: `id`, `label`, optional `icon`, `shortcut`, `destructive`, `disabled` |
| ariaLabel | string | Open item menu | Accessible name of the icon trigger |
| align | start \| center \| end | end | Menu alignment |
| onSelect | (id, item) => void | — | Fires on item activation; destructive items follow a separator |

## Accessibility

- The trigger is a real button exposing `aria-haspopup="menu"` and `aria-expanded`; items style hover/focus with `data-highlighted:` (never `data-active:`).
- Keyboard: `Enter`/`Space`/`ArrowDown` opens, arrows traverse, `Home`/`End` jump, typeahead jumps by label, `Enter`/`Space` activates, `Escape` closes and restores focus.
- Outside press dismisses the menu; at 390px the popup caps at `calc(100vw - 1.5rem)`, rows keep 44px touch targets, and long lists scroll inside with contained overscroll.
- Motion: `s02-menu-in` on open, `s02-menu-out` on close (eased tweens, exit accelerates), items stagger with `s02-list-in`. `prefers-reduced-motion` collapses everything to an instant state.

## Do / Don't

- Do put the most likely action first and destructive actions last, after a separator.
- Don't hide the only path to a critical action here on touch layouts.
