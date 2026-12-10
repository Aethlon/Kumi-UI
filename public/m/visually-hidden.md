# Visually Hidden

Hides content visually (clip + 1px box) while keeping it available to assistive technology - the sr-only utility, as a component.

## Installation

```tsx
import { VisuallyHidden } from "@kumi/ui/visually-hidden"
```

## Usage

```tsx
<p>Saved <VisuallyHidden>just now, by you</VisuallyHidden></p>
<a href="#main">
  <VisuallyHidden variant="focusable" tabIndex={0}>Skip to content</VisuallyHidden>
</a>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "focusable"` | `"default"` | `focusable` reveals the element on focus (skip-link pattern) |
| `as` | `"span" \| "div" \| "p"` | `"span"` | Rendered element |
| `children` | ReactNode | - | Content exposed to assistive tech |
| `tabIndex` | number | - | Set `0` with `focusable` to make it reachable |

## A11y

- Uses the clip technique, not `display:none`, so content stays in the accessibility tree and find-in-page.
- Never put interactive content inside the default variant; it cannot be seen or focused comfortably. Use `focusable` for that.

## Do / Don't

- Do use it for icon-button labels, live-region context, and duplicated mobile/desktop headings.
- Don't hide essential visible information with it, and don't combine it with `aria-hidden`.
