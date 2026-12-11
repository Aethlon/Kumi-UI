# Menu Trigger

A reusable button-plus-menu: label, optional leading icon and chevron, and items with shortcuts or destructive styling.

## When to use

- Use it for row actions and overflow menus.
- Do not use it for forms that submit values, or for long destination lists (use `page-nav`).

## Install

```tsx
import { MenuTrigger } from "@kumi/ui/menu-trigger"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | MenuTriggerItem[] | — | Menu entries with id, label, icon, shortcut, destructive, disabled |
| label | string | — | Trigger text and accessible name |
| icon | ReactNode | — | Leading trigger icon |
| chevron | boolean | true | Show the trailing caret |
| align / side | string | end / bottom | Menu placement |
| onSelect | (id, item) => void | — | Fires when an item is chosen |

## Accessibility

- The trigger exposes `aria-haspopup`/`aria-expanded` via Base UI; menu items use `data-highlighted` styling with the snappy ease.
- Keyboard: `Enter`/`Space` opens, arrows move, `Escape` closes and returns focus.
- Motion is an eased menu tween only and collapses under `prefers-reduced-motion`.

## Motion

- The menu surface uses the staged menu tier (`s02-menu-in` / faster `s02-menu-out` on `data-open` / `data-closed`) with `data-highlighted` row highlights.
- The trigger chevron rotates 180° over 200ms `--ease-snappy` while open; rows reach 44px tall below `sm`, and the panel is capped to the viewport width at 390px.
- Destructive rows keep the destructive token on the indicator text/icon plus the printed label — never colour alone.
- Under `prefers-reduced-motion` the menu tween and chevron rotation collapse to their end states.

## Do / Don't

- Do keep the selected value visible in the trigger.
- Don't hide destructive actions inside a jump menu.
