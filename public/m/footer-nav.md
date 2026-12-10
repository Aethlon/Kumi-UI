# Footer Nav

Link columns for a site footer. Columns use a one-column stack on narrow screens (390px included), widen to two, then four. Headings are dotmatrix uppercase; links are muted until hover, brand when active.

## Installation

```bash
npx shadcn@latest add @kumi/footer-nav
```

## Usage

```tsx
import { FooterNav } from "@kumi/ui/footer-nav"

<FooterNav
  columns={[
    {
      id: "product",
      label: "Product",
      links: [{ id: "features", label: "Features", href: "/features" }],
    },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `FooterNavColumn[]` | — | `{ id, label, links[] }`; wins over `items` |
| `items` | `FooterNavLink[]` | — | Flat list fallback |
| `layout` | `"columns" \| "inline" \| "stacked"` | `"columns"` (`"stacked"` for flat items) | Arrangement |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Link text size |
| `label` | string | `"Footer"` | `aria-label` of the nav landmark |
| `onNavigate` | `(link, event) => void` | — | Click hook; `preventDefault()` to intercept |
| `children` | ReactNode | — | Replaces columns/items entirely |

Each link: `{ id, label, href, active?, external?, disabled? }`. Active links get `aria-current="page"`.

## Accessibility

- Real anchors with a visible `focus-visible` ring; native `Tab`/`Enter`.
- Current page is brand text **and** `aria-current` — never colour alone.
- Column headings are plain text, not headings, so they don't pollute the page outline. Pass `label` to name the landmark.

## Do / Don't

- Do keep columns to 3–5 links; long tails belong in `SiteFooter` legal row or a sitemap page.
- Don't mark more than one link active.
- Don't use `FooterNav` in headers — use `HeaderNav`.
