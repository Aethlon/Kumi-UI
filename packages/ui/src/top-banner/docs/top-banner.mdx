# Top Banner

A full-width dismissible bar at the top of a page or panel: opaque matte surface, hairline bottom rule, tone glyph, optional dotmatrix meta badge, one action and a close button. Placement is the caller's job — render it as the first child of the page shell.

## Installation

```bash
npx shadcn@latest add @kumi/top-banner
```

## Usage

```tsx
import { TopBanner } from "@kumi/ui/top-banner"

export default function Demo() {
  return (
    <TopBanner
      variant="brand"
      badgeLabel="NEW"
      title="Kumi 0.4 is live"
      actionLabel="View changelog"
      actionHref="#changelog"
    >
      Streaming answers and lattice telemetry ship in this release.
    </TopBanner>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "brand" \| "success" \| "warning" \| "error"` | `"default"` | Tone glyph and (for `brand`) tonal wash; chrome stays neutral |
| `size` | `"sm" \| "default"` | `"default"` | Padding and text scale |
| `title` | ReactNode | — | Leading heading, rendered inline before the body |
| `badgeLabel` | string | — | Dotmatrix meta badge (e.g. `NEW`, `44.0`) |
| `icon` | ReactNode \| null | Tone glyph | Leading glyph; `null` suppresses it |
| `action` | ReactNode | — | Trailing action slot; wins over `actionLabel` |
| `actionLabel` / `actionHref` / `onAction` | string / string / () => void | — | Built-in action button, rendered as a link when `actionHref` is set |
| `dismissible` | boolean | `true` | Show the dismiss button |
| `dismissLabel` | string | `"Dismiss top banner"` | Accessible name of the dismiss button |
| `open` / `defaultOpen` | boolean | `true` (uncontrolled) | Controlled or initial visibility |
| `onDismiss` / `onOpenChange` | () => void / (open: boolean) => void | — | Dismiss callbacks |
| `children` | ReactNode | — | Body copy after the title |

## Motion

- Enters with `s02-pop-in` and leaves with `s02-pop-out` (a faster `--ease-exit` tween), driven by `data-open` / `data-closed`; the bar unmounts only after the exit tween.
- `prefers-reduced-motion: reduce` collapses both to the instant end state.

## Accessibility

- Rendered with `role="region"`. Pass an `aria-label` when more than one region landmark is on the page so assistive tech can tell them apart.
- The glyph is decorative (`aria-hidden`); tone is never carried by colour alone — the badge and words differ per variant.
- Dismiss and action are real `Button`s with accessible names, visible focus rings and 44px touch targets; keyboard users can tab to them and activate with Enter/Space.
- Full-width and wrapping at 390px: the copy wraps, the action row wraps, and nothing overflows horizontally.

## When to use

- App-wide or page-wide notices that sit above content: launches, maintenance windows, degraded service, expiring credentials.

## When not to use

- Notices inside a form or article flow — use `inline-banner`. Persistent navigation or global status chrome — use `sticky-banner` / app header patterns.
