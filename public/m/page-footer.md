# Page Footer

The bottom band of a page: summary and meta on one side, actions on the other, and a slot below for pagination or legal links.

## Installation

```tsx
import { PageFooter } from "@kumi/ui/page-footer"
```

## Usage

```tsx
<PageFooter summary="12 of 48 runs" meta="UPDATED 08:42" actions={<Button>Export</Button>}>
  <nav aria-label="Pagination">...</nav>
</PageFooter>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `summary` | ReactNode | - | Primary line (counts, totals) |
| `meta` | ReactNode | - | Dotmatrix telemetry line |
| `actions` | ReactNode | - | Trailing actions |
| `align` | `"start" \| "between" \| "center"` | `"between"` | Row alignment |
| `surface` | `"default" \| "muted" \| "borderless"` | `"default"` | Band surface |
| `size` | `"sm" \| "md"` | `"md"` | Padding scale |
| `children` | ReactNode | - | Secondary slot (pagination/links) |

## A11y

- Landmark `<footer>`; pagination keeps its own labelled `<nav>` with `aria-current="page"`.
- Rows wrap on narrow (390px) viewports instead of overflowing.

## Do / Don't

- Do put one primary action cluster here per page region.
- Don't repeat the App Footer link columns inside a Page Footer.
