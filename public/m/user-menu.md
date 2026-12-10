# User Menu

An avatar trigger showing name and email, opening a menu with identity header, profile items, and sign out.

## When to use

- Use it for top-bar account access.
- Do not use it for forms that submit values, or for long destination lists (use `page-nav`).

## Install

```tsx
import { UserMenu } from "@kumi/ui/user-menu"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| user | UserMenuUser | — | name, email, optional role badge, imageSrc, initials |
| items | UserMenuItem[] | profile / settings / shortcuts | Custom menu entries |
| showSignOut | boolean | true | Append the destructive sign-out item |
| align | start \| center \| end | end | Menu alignment |
| onSelect / onSignOut | (id) => void | — | Fire on item choice / sign out |

## Accessibility

- The trigger exposes `aria-haspopup`/`aria-expanded` via Base UI; menu items use `data-highlighted` styling with the snappy ease.
- Keyboard: `Enter`/`Space` opens, arrows move, `Escape` closes and returns focus.
- Motion is an eased menu tween only and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep the selected value visible in the trigger.
- Don't hide destructive actions inside a jump menu.
