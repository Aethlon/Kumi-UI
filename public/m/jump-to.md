# Jump To

A form-field-shaped jump control: label, select-style trigger showing the current destination, and a radio menu.

## When to use

- Use it for settings pages and preference panels.
- Do not use it for forms that submit values, or for long destination lists (use `page-nav`).

## Install

```tsx
import { JumpTo } from "@kumi/ui/jump-to"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | JumpToItem[] | — | Destinations with id, label, optional href |
| label / description | string | Jump to / — | Field label and helper text |
| value / defaultValue | string | — | Controlled or initial destination id |
| placeholder | string | Select destination | Shown before any selection |
| disabled | boolean | false | Disables the trigger |
| onJump / onValueChange | (item) => void | — | Fire on selection |

## Accessibility

- The trigger exposes `aria-haspopup`/`aria-expanded` via Base UI; menu items use `data-highlighted` styling with the snappy ease.
- Keyboard: `Enter`/`Space` opens, arrows move, `Escape` closes and returns focus.
- Motion is an eased menu tween only and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep the selected value visible in the trigger.
- Don't hide destructive actions inside a jump menu.
