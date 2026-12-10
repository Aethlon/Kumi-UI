# Sticky Banner

A dismissible banner that stays pinned to the top of its scroll container (`sticky top-0 z-40`) while content scrolls beneath it: opaque matte surface, hairline bottom rule, tone glyph, optional dotmatrix meta badge, one action and a close button. Because the surface is opaque — never glass — text scrolling underneath stays unreadable-by-design rather than smeared.

## Installation

```bash
npx shadcn@latest add @kumi/sticky-banner
```

## Usage

```tsx
import { StickyBanner } from "@kumi/ui/sticky-banner"

export default function Demo() {
  return (
    <StickyBanner
      variant="brand"
      badgeLabel="LIVE"
      title="Run #2048 is streaming"
      actionLabel="Jump to run"
      actionHref="#run-2048"
    >
      Vector search is in progress — results land below as they arrive.
    </StickyBanner>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "brand" \| "success" \| "warning" \| "error"` | `"default"` | Tone glyph and (for `brand`) tonal wash; chrome stays neutral |
| `size` | `"sm" \| "default"` | `"default"` | Padding and text scale |
| `title` | ReactNode | — | Leading heading, rendered inline before the body |
| `badgeLabel` | string | — | Dotmatrix meta badge (e.g. `LIVE`, `04`) |
| `icon` | ReactNode \| null | Tone glyph | Leading glyph; `null` suppresses it |
| `action` | ReactNode | — | Trailing action slot; wins over `actionLabel` |
| `actionLabel` / `actionHref` / `onAction` | string / string / () => void | — | Built-in action button, rendered as a link when `actionHref` is set |
| `dismissible` | boolean | `true` | Show the dismiss button |
| `dismissLabel` | string | `"Dismiss sticky banner"` | Accessible name of the dismiss button |
| `open` / `defaultOpen` | boolean | `true` (uncontrolled) | Controlled or initial visibility |
| `onDismiss` / `onOpenChange` | () => void / (open: boolean) => void | — | Dismiss callbacks |
| `children` | ReactNode | — | Body copy after the title |

Placement is the caller's job: the sticky positioning is relative to the nearest scrolling ancestor, so render the banner as the first child of that scroll container.

## Accessibility

- Rendered with `role="region"`. Pass an `aria-label` when more than one region landmark is on the page.
- The glyph is decorative (`aria-hidden`); tone is never carried by colour alone — the badge and words differ per variant.
- Dismiss and action are real `Button`s with accessible names and visible focus rings. Keyboard scrolling keeps the banner reachable; focus is never trapped by it.
- Motion is an eased colour tween that collapses under `prefers-reduced-motion`.

## When to use

- Live run status, paused-autopilot guards, connection state and editing presence that must remain visible while a long page scrolls.

## When not to use

- One-time page notices that should scroll away — use `top-banner`. In-flow form guidance — use `inline-banner`.
