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
| open / onOpenChange | boolean / (open) => void | — | Controlled menu open state |
| onSelect / onSignOut | (id) => void | — | Fire on item choice / sign out |

## Accessibility

- The trigger exposes `aria-haspopup`/`aria-expanded` via Base UI; menu items use `data-highlighted` styling with the snappy ease.
- Keyboard: `Enter`/`Space` opens, arrows move, `Escape` closes and returns focus.
- Motion is an eased menu tween only (`s02-menu-in/out` on `data-open`/`data-closed`) and collapses under `prefers-reduced-motion`.
- The trigger is a 44px target on touch, the chevron rotates while open, menu items reach 44px on coarse pointers, and the panel is capped at `calc(100vw - 1.5rem)`.
- The example opens/closes the menu every 2.6s, pausing on hover/focus and handing over on first interaction; static under reduced motion.

## Do / Don't

- Do keep the selected value visible in the trigger.
- Don't hide destructive actions inside a jump menu.
