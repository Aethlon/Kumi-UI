# Nav List

A semantic `<ul>` wrapper for navigation rows. It owns list semantics, orientation, and spacing so link rows (`NavItem`, `NavLink`) stay focused on their own content.

## Installation

```bash
npx shadcn@latest add @kumi/nav-list
```

## Usage

```tsx
import { NavList } from "@kumi/ui/nav-list"
import { NavItem } from "@kumi/ui/nav-item"

<NavList label="Primary">
  <li>
    <NavItem href="/" active>
      Home
    </NavItem>
  </li>
  <li>
    <NavItem href="/docs">Docs</NavItem>
  </li>
</NavList>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | — | Renders as `aria-label` on the `<ul>` |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Stack direction |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Gap between items |
| `className` | string | — | Merged after component classes |
| `children` | ReactNode | — | `<li>` items |

All other `<ul>` attributes pass through.

## Accessibility

- Renders a real `<ul>`/`<li>` structure; screen readers announce list position.
- Pass `label` whenever the list is one of several on the page.
- Keyboard behaviour comes from the links inside; nothing here intercepts keys.
- Layout shifts use no motion, so reduced-motion needs no special handling.

## Motion

- Orientation is exposed as `data-orientation`; layout changes tween with the rows own eased hover/press states.

## Do / Don't

- Do put link rows inside `<li>` elements.
- Do use `orientation="horizontal"` only where rows fit on one line (wrap is on).
- Don't use `NavList` for non-navigation lists with rich multi-line content — use `List`.
