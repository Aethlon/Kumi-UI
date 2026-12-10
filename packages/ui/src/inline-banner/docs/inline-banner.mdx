# Inline Banner

An in-flow notice that sits inside content — forms, settings, articles: matte card chrome, a hairline border with one tone accent on the left edge, a tone glyph, optional dotmatrix meta badge, title, body, an action slot and an optional dismiss button. For centred whole-panel states use the `*-frame` components instead.

## Installation

```bash
npx shadcn@latest add @kumi/inline-banner
```

## Usage

```tsx
import { InlineBanner } from "@kumi/ui/inline-banner"

export default function Demo() {
  return (
    <InlineBanner
      variant="warning"
      badgeLabel="CHECK"
      title="Two fields need attention"
      actionLabel="Review fields"
      actionHref="#billing"
    >
      The billing email and region below still need values before you continue.
    </InlineBanner>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "brand" \| "success" \| "warning" \| "error"` | `"default"` | Tone accent + glyph; chrome stays neutral |
| `size` | `"sm" \| "default"` | `"default"` | Padding and text scale |
| `title` | ReactNode | — | Heading line above the body |
| `badgeLabel` | string | — | Dotmatrix meta badge above the title |
| `icon` | ReactNode \| null | Tone glyph | Leading glyph; `null` suppresses it |
| `action` | ReactNode | — | Trailing action slot; wins over `actionLabel` |
| `actionLabel` / `actionHref` / `onAction` | string / string / () => void | — | Built-in action button, rendered as a link when `actionHref` is set |
| `dismissible` | boolean | `false` | Show a dismiss button that hides the notice |
| `dismissLabel` | string | `"Dismiss inline banner"` | Accessible name of the dismiss button |
| `open` / `defaultOpen` | boolean | `true` (uncontrolled) | Controlled or initial visibility |
| `onDismiss` / `onOpenChange` | () => void / (open: boolean) => void | — | Dismiss callbacks |
| `children` | ReactNode | — | Body copy under the title |

## Accessibility

- Rendered with `role="note"` and `aria-live="polite"` (atomic): it informs without interrupting, and updates are announced once.
- The glyph is decorative (`aria-hidden`); tone is never carried by colour alone — the badge and words differ per variant.
- Dismiss and action are real controls with accessible names and visible focus rings; they grow to 44px on touch.
- Motion: `s02-pop-in` on mount and `s02-pop-out` before unmount (via Presence), collapsing under `prefers-reduced-motion`.

## When to use

- Inline guidance inside forms, settings and articles: prerequisites, expiries, degraded states, confirmations, validation summaries.

## When not to use

- Whole-page bars above the header — use `top-banner` / `sticky-banner`. Whole-panel empty/error/loading states — use the matching `*-frame`. One-off transient confirmations — use a toast.
