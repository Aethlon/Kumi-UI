# Nav Item

A full-width navigation row: leading icon, label, optional description, a `Badge` count, and trailing content — all inside one real anchor. Wrap it in an `<li>` when used inside `NavList` or any `<ul>`.

## Installation

```bash
npx shadcn@latest add @kumi/nav-item
```

## Usage

```tsx
import { NavItem } from "@kumi/ui/nav-item"
import { Bell } from "@phosphor-icons/react"

<NavItem href="/inbox" icon={<Bell weight="light" />} badge={3} description="3 unread">
  Inbox
</NavItem>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | string | — | Destination, passed straight to the anchor |
| `variant` | `"default" \| "quiet" \| "inset"` | `"default"` | Hover surface |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Row density |
| `active` | boolean | `false` | Brand text + muted fill + `aria-current="page"` |
| `icon` | ReactNode | — | Leading icon, decorative |
| `description` | ReactNode | — | Secondary line under the label |
| `badge` | ReactNode | — | Rendered in a `Badge` (secondary) at the trailing edge |
| `trailing` | ReactNode | — | Custom trailing content (chevron, kbd hint) |
| `external` | boolean | `false` | New tab + safe `rel` + arrow glyph |
| `disabled` | boolean | `false` | Inert: no href, unfocusable, `aria-disabled` |
| `className` | string | — | Merged after component classes |

## Accessibility

- Active row carries `aria-current="page"`; status is never colour alone.
- Visible `focus-visible` ring; native anchor keyboard behaviour (`Tab`, `Enter`).
- Icon is `aria-hidden` — the label (or `aria-label`) names the link.
- Eased hover tween collapses under `prefers-reduced-motion`.

## Motion

- The active row carries a brand edge indicator that scales in on a 200ms snappy tween; label text stays foreground/muted and rows are 44px targets.

## Do / Don't

- Do keep one active item per list.
- Do wrap rows in `<li>` inside a semantic list.
- Don't nest buttons or other links inside a `NavItem`.
