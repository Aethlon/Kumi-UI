# Header Nav

The link row that lives inside a site header: real anchors, an active route marked with `aria-current="page"` and brand text, optional badges, and — by default — collapse below the `md` breakpoint so a mobile menu button can take over.

## Installation

```bash
npx shadcn@latest add @kumi/header-nav
```

## Usage

```tsx
import { HeaderNav } from "@kumi/ui/header-nav"

<HeaderNav
  items={[
    { id: "home", label: "Home", href: "/" },
    { id: "docs", label: "Docs", href: "/docs", badge: 2 },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `HeaderNavItem[]` | — | Links (`id`, `label`, `href`, optional `icon`/`badge`/`external`/`disabled`/`active`) |
| `label` | string | `"Primary"` | `aria-label` of the nav landmark |
| `activeId` / `defaultActiveId` | string | first item | Controlled / initial active item |
| `onActiveChange` | `(id) => void` | — | Fired on link click |
| `onNavigate` | `(item, event) => void` | — | Intercept navigation (`event.preventDefault()`) |
| `variant` | `"underline" \| "pill" \| "quiet"` | `"underline"` | Link treatment |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Link height |
| `collapse` | boolean | `true` | Hidden below `md` |
| `children` | ReactNode | — | Replaces the item list entirely |

All other `<nav>` attributes pass through. A per-item `active: true` wins over state.

## Accessibility

- One `aria-current="page"` link per landmark; current is never colour alone (brand text plus underline/fill).
- Visible `focus-visible` ring on every link; native `Tab`/`Enter` behaviour.
- Collapsed state uses `hidden` below `md`, so collapsed links leave the tab order — pair it with a menu button (`SiteHeader`) so mobile users still have a path.

## Motion

- Links tween background/colour over 200ms `--ease-snappy` on hover, focus and activation; there is no press scale on text links (they underline/thicken instead).
- The active route uses `--brand` only on the link itself, always paired with `aria-current="page"` and a visible cue (underline, or pill fill in the `pill` variant) — never colour alone.
- Links reach 44px tall on coarse pointers. Under `prefers-reduced-motion` the tween collapses to the instant end state.

## Do / Don't

- Do keep header rows to the 4–6 primary destinations.
- Don't duplicate the mobile drawer links in a second `HeaderNav` on the same breakpoint.
- Don't put actions (buttons) in `items` — use `SiteHeader` `actions`.
