# Site Header

Sticky top bar with a brand anchor, a desktop navigation slot, right-aligned actions, dotmatrix meta, and a mobile menu toggle that opens a collapsed panel below the `md` breakpoint.

## Installation

```bash
npx shadcn@latest add @kumi/site-header
```

## Usage

```tsx
import { SiteHeader } from "@kumi/ui/site-header"

<SiteHeader
  brandHref="/"
  brandLabel="Acme"
  brandMeta="WS-01"
  nav={<nav aria-label="Primary">…</nav>}
  mobileNav={<nav aria-label="Mobile">…</nav>}
  actions={<button>Sign in</button>}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | ReactNode | — | Brand slot; wins over the composite below |
| `brandLabel` / `brandMark` / `brandMeta` | ReactNode | — | Composite brand anchor content |
| `brandHref` | string | — | Destination of the composite brand anchor |
| `nav` | ReactNode | — | Desktop nav slot, hidden below `md` |
| `children` | ReactNode | — | Alternative to `nav` |
| `actions` | ReactNode | — | Right-aligned actions |
| `meta` | ReactNode | — | Dotmatrix meta, `lg` and up only |
| `mobileNav` | ReactNode | — | Panel content; its presence enables the menu toggle |
| `menuOpen` / `defaultMenuOpen` / `onMenuOpenChange` | boolean / callback | `false` | Controlled / initial / change handler for the panel |
| `variant` | `"default" \| "bordered" \| "bare"` | `"default"` | Surface treatment |
| `sticky` | boolean | `true` | Sticks to the top of the viewport |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Bar height |

All other `<header>` attributes pass through.

## Accessibility

- The toggle is a real button with `aria-expanded`, `aria-controls`, and a label that follows state (`Open navigation` / `Close navigation`).
- The desktop nav slot and the mobile panel are never both interactive paths at the same width: the panel only mounts when open, and both hide at the opposite breakpoint.
- Active routing stays the consumer's job (`aria-current` on the active link) — see `HeaderNav`.

## Do / Don't

- Do pass a `HeaderNav` as `nav` and a stacked link list as `mobileNav`, sharing one active id.
- Don't nest a second `<header>` landmark inside `brand` or `actions`.
- Don't rely on the mobile panel on desktop: it is `md:hidden`.


## Motion and touch

The mobile panel reveals with a staged grid-rows 0fr to 1fr tween (opacity + rows, data-open/data-closed), closes on Escape, and the toggle icon crossfades; hidden panel content is inert and aria-hidden.
