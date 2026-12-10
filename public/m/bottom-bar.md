# Bottom bar

A bar pinned to the bottom edge for mobile navigation or persistent actions, with safe-area padding so content clears home indicators on fixed installs.

## When to use

- Use it for thumb-reach primary destinations (Home / Search / Alerts) or a persistent action row on mobile surfaces.
- Do not use it as a tab switcher — use `pill-tabs` or `segmented-tabs` for in-place panel switching.

## Install

```tsx
import { BottomBar, BottomBarItem } from "@kumi/ui/bottom-bar"
```

## Usage

```tsx
<BottomBar>
  <BottomBarItem href="/" active>
    <House size={20} weight="light" aria-hidden />
    Home
  </BottomBarItem>
</BottomBar>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "muted" \| "quiet"` | `"default"` | Hairline top border, muted fill, or transparent |
| `position` | `"fixed" \| "sticky" \| "static"` | `"fixed"` | Fixed to the viewport bottom by default |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Horizontal padding and bar height |
| `start` / `end` | ReactNode | — | Leading / trailing slots; `start` overrides `children` |
| `aria-label` | string | `"Bottom"` | Accessible name of the nav landmark |
| `active` (item) | boolean | `false` | Foreground ink plus `aria-current="page"` |

## Accessibility

- Renders a `nav` landmark; items are real links with a 44px minimum touch target and visible `focus-visible` rings.
- Fixed installs pad `env(safe-area-inset-bottom)` so nothing hides under the home indicator.
- Matte opaque surface only — no backdrop blur, so content never ghosts through the bar.

## Do / Don't

- Do reserve bottom padding on page content equal to the bar height when `position="fixed"`.
- Don't stack a second fixed bar (cookie banner, chat composer) at the same edge without offsetting.
