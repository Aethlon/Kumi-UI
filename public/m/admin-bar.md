# Admin bar

A tonal strip that announces the admin console — inverted matte by default, brand while live, muted when quiet — so operators always know which surface they are editing.

## When to use

- Use it at the very top of admin-only surfaces, above `utility-bar` / `top-bar`, with an exit action pinned to the end.
- Do not use it for public chrome — use `top-bar` or `utility-bar` for visitor-facing status.

## Install

```tsx
import { AdminBar, AdminBarItem } from "@kumi/ui/admin-bar"
```

## Usage

```tsx
<AdminBar
  start={
    <>
      <span className="font-dotmatrix text-xs">ADMIN / LIVE</span>
      <AdminBarItem href="/admin" active>Console</AdminBarItem>
    </>
  }
  end={<AdminBarItem href="/">Exit admin</AdminBarItem>}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "brand" \| "muted"` | `"default"` | Inverted matte, brand tone, or muted well |
| `size` | `"sm" \| "md"` | `"md"` | Horizontal padding and strip height |
| `start` / `end` | ReactNode | — | Leading admin slot (scrolls internally) / trailing actions; `start` overrides `children` |
| `active` (item) | boolean | `false` | Full opacity plus underline and `aria-current="page"` |

## Accessibility

- Renders a labelled `region` ("Admin" by default); leading content scrolls inside the bar at 390px instead of overflowing the page.
- Items keep native link focus order with visible `focus-visible` rings; tone never carries meaning alone — pair the dot with text (`ADMIN / LIVE`).

## Do / Don't

- Do always offer an obvious exit from the admin surface.
- Don't paint the whole app shell in the brand tone — the strip is a signal, not a theme.
