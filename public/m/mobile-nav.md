# Mobile Nav

Bottom navigation bar for small screens: icon over label, an optional badge on the icon, and one active route marked with brand text plus `aria-current="page"`. Hidden at `md` and up by default.

## Installation

```bash
npx shadcn@latest add @kumi/mobile-nav
```

## Usage

```tsx
import { MobileNav } from "@kumi/ui/mobile-nav"

<MobileNav
  fixed
  items={[
    { id: "home", label: "Home", href: "/", icon: <House weight="light" /> },
    { id: "inbox", label: "Inbox", href: "/inbox", badge: 3 },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `MobileNavItem[]` | — | `{ id, label, href, icon?, badge?, active?, external?, disabled? }` |
| `label` | string | `"Primary"` | `aria-label` of the nav landmark |
| `activeId` / `defaultActiveId` / `onActiveChange` | string / callback | first item | Active-route state |
| `onNavigate` | `(item, event) => void` | — | Click hook; `preventDefault()` to intercept |
| `variant` | `"bar" \| "floating" \| "bare"` | `"bar"` | Surface treatment |
| `fixed` | boolean | `false` | Pins to the bottom of the viewport (with safe-area padding) |
| `collapse` | boolean | `true` | Hidden at `md` and up |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Link padding and icon size |
| `children` | ReactNode | — | Replaces the item list entirely |

All other `<nav>` attributes pass through. A per-item `active: true` wins over state.

## Accessibility

- Real anchors, native `Tab`/`Enter`, visible `focus-visible` ring on every item.
- Badge counts are plain text inside the link, so they are announced with the label.
- When `collapse` is on, the whole bar leaves the tab order at `md` and up — pair it with a desktop `HeaderNav` so there is always exactly one primary navigation visible.

## Motion

- Items tween background/colour over 200ms `--ease-snappy`, with an `active:` background tint as the touch equivalent of hover (no hover-only affordances).
- The active route uses `--brand` on the icon pill and label, always paired with the printed label and `aria-current="page"` — never colour alone.
- Links reach 44px tall on coarse pointers; the `fixed` variant keeps safe-area bottom padding. Under `prefers-reduced-motion` tweens collapse to the end state.

## Do / Don't

- Do keep bottom bars to 3–5 destinations; overflow belongs in a drawer (`DrawerNav`).
- Don't duplicate the active state in both the bar and the header nav at the same breakpoint.
- Don't set `fixed` without giving page content bottom padding for the bar height.
