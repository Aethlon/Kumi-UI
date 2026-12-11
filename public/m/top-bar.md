# Top bar

The persistent header bar pinned to the top of the viewport (or stuck in flow), with leading/trailing slots and safe-area padding for fixed installs.

## When to use

- Use it as the app's top chrome: brand and primary links in `start`, actions in `end`.
- Do not duplicate it with `app-header` on the same page — pick one. For a meta strip above it use `utility-bar`; for admin tone use `admin-bar`.

## Install

```tsx
import { TopBar } from "@kumi/ui/top-bar"
```

## Usage

```tsx
<TopBar
  start={<span>Kumi Console</span>}
  end={<button type="button">Notify</button>}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "muted" \| "quiet"` | `"default"` | Hairline bottom border, muted fill, or transparent |
| `position` | `"fixed" \| "sticky" \| "static"` | `"sticky"` | Sticks in flow by default; `fixed` pins to the viewport top |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Horizontal padding and bar height |
| `start` / `end` | ReactNode | — | Leading slot (brand, links) / trailing actions; `start` overrides `children` |

## Accessibility

- Renders a `header` landmark; slot content keeps natural tab order with visible focus rings.
- Fixed installs pad `env(safe-area-inset-top)` so content clears notches and status bars.
- Matte opaque surface only — no backdrop blur.

## Do / Don't

- Do reserve top padding on page content equal to the bar height when `position="fixed"`.
- Don't nest a second `header` landmark inside the slots.


## Motion and touch

Surface changes tween background/border color with an eased curve; safe-area top inset is applied when fixed.
