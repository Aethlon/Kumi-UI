# Share Menu

A share dropdown — copy link, email, embed by default — with transient "Copied" feedback on the trigger after a clipboard copy.

## When to use

- Use it next to the artifact being shared (a relay, report or page).
- Do not use it for permission management (who can access) — that needs a dedicated surface.

## Install

```tsx
import { ShareMenu } from "@kumi/ui/share-menu"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | ShareMenuItem[] | copy-link/email/embed | Destinations: `id`, `label`, optional `icon`, `disabled` |
| shareUrl | string | — | URL copied by the built-in `copy-link` item (guarded; safe without clipboard access) |
| triggerLabel | string | Share | Visible trigger text (shows "Copied" for 2s after a copy) |
| ariaLabel | string | Open share menu | Accessible name of the trigger |
| onSelect | (id, item) => void | — | Fires on destination choice |

## Accessibility

- The trigger exposes `aria-haspopup="menu"` / `aria-expanded`; copied feedback is visible text, not colour alone, and items use `data-highlighted:` (never `data-active:`).
- Keyboard: `Enter`/`Space`/`ArrowDown` opens, arrows traverse, `Home`/`End` jump, typeahead jumps by label, `Enter`/`Space` activates, `Escape` closes and restores focus.
- Outside press dismisses the menu; at 390px the popup caps at `calc(100vw - 1.5rem)`, rows keep 44px touch targets, and long lists scroll inside with contained overscroll.
- Motion: `s02-menu-in` / `s02-menu-out` driven by `data-open` / `data-closed`, items stagger with `s02-list-in`; `prefers-reduced-motion` collapses to an instant state.

## Do / Don't

- Do pass a canonical `shareUrl` (no tracking params).
- Don't copy silently — keep the feedback visible while the menu closes.
