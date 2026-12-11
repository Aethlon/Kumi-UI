# Sub nav

A compact underline link row that sits directly under a page header for section-level routes within one object (a project, a dashboard, a run).

## When to use

- Use it under `top-bar` / `app-header` when destinations are routes, not in-place panels.
- Do not use it to swap panels — use `underline-tabs` for tab semantics. For a taller section nav with a trailing slot, use `secondary-nav`.

## Install

```tsx
import { SubNav, SubNavItem } from "@kumi/ui/sub-nav"
```

## Usage

```tsx
<SubNav aria-label="Project">
  <SubNavItem href="/projects/acme" active>Overview</SubNavItem>
  <SubNavItem href="/projects/acme/activity">Activity</SubNavItem>
</SubNav>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "quiet"` | `"default"` | Hairline rule + background, or transparent |
| `size` | `"sm" \| "md"` | `"md"` | Padding (root) and row height (list/items — pass the same `size` to items) |
| `aria-label` | string | `"Sub navigation"` | Accessible name of the nav landmark |
| `active` (item) | boolean | `false` | Foreground underline plus `aria-current="page"` |

## Accessibility

- Renders a `nav` landmark with real links in natural tab order; the active link carries `aria-current="page"`.
- The row scrolls horizontally inside its own box (`overflow-x-auto`), so it never overflows the page at 390px.
- Focus rings stay visible on every link.

## Do / Don't

- Do mark exactly one link active per page.
- Don't use it for panel switching — if nothing navigates, use `underline-tabs`.


## Motion and touch

Items carry 44px touch targets (pointer-coarse), an eased underline on the active link, and the list scrolls inside its own row at 390px.
