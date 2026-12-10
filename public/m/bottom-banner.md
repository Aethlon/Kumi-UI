# Bottom Banner

A full-width dismissible bar at the bottom of a page or panel: opaque matte surface, hairline top rule, tone glyph, optional dotmatrix meta badge, one action and a close button. Render it in flow by default, or pass `fixed` to pin it to the viewport bottom (add bottom padding to the page so content is not covered).

## Installation

```bash
npx shadcn@latest add @kumi/bottom-banner
```

## Usage

```tsx
import { BottomBanner } from "@kumi/ui/bottom-banner"

export default function Demo() {
  return (
    <BottomBanner
      variant="brand"
      badgeLabel="BETA"
      title="Try lattice telemetry"
      actionLabel="Open settings"
      actionHref="#settings"
    >
      The new run matrix is open to this workspace for two weeks.
    </BottomBanner>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "brand" \| "success" \| "warning" \| "error"` | `"default"` | Tone glyph and (for `brand`) tonal wash; chrome stays neutral |
| `size` | `"sm" \| "default"` | `"default"` | Padding and text scale |
| `fixed` | boolean | `false` | Pin to the viewport bottom (`fixed inset-x-0 bottom-0 z-40`) |
| `title` | ReactNode | — | Leading heading, rendered inline before the body |
| `badgeLabel` | string | — | Dotmatrix meta badge (e.g. `BETA`, `04`) |
| `icon` | ReactNode \| null | Tone glyph | Leading glyph; `null` suppresses it |
| `action` | ReactNode | — | Trailing action slot; wins over `actionLabel` |
| `actionLabel` / `actionHref` / `onAction` | string / string / () => void | — | Built-in action button, rendered as a link when `actionHref` is set |
| `dismissible` | boolean | `true` | Show the dismiss button |
| `dismissLabel` | string | `"Dismiss bottom banner"` | Accessible name of the dismiss button |
| `open` / `defaultOpen` | boolean | `true` (uncontrolled) | Controlled or initial visibility |
| `onDismiss` / `onOpenChange` | () => void / (open: boolean) => void | — | Dismiss callbacks |
| `children` | ReactNode | — | Body copy after the title |

## Accessibility

- Rendered with `role="region"` and `aria-live="polite"` (atomic). Pass an `aria-label` when more than one region landmark is on the page.
- The glyph is decorative (`aria-hidden`); tone is never carried by colour alone — the badge and words differ per variant.
- Dismiss and action are real controls with accessible names and visible focus rings; they grow to 44px on touch.
- When `fixed`, the bar reserves `env(safe-area-inset-bottom)` padding so it clears the home indicator, and wraps without horizontal overflow at 390px.
- Motion: `s02-pop-in` on mount and `s02-pop-out` before unmount (via Presence), collapsing under `prefers-reduced-motion`. Keep keyboard focus visible above the bar by reserving space at the page bottom.

## When to use

- Foot-of-page notices, preview-mode warnings, storage/quota nudges and publish failures that must stay reachable while scrolling.

## When not to use

- Notices inside a form or article flow — use `inline-banner`. App-wide launches above the header — use `top-banner`.
