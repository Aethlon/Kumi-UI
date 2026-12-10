# Callout

A left-aligned notice inside content flow: matte card chrome, a hairline border with one tone accent on the left edge, a tone glyph, optional title, body copy, an action slot and an optional dismiss button. For centred whole-panel states use the `*-frame` components instead.

## Installation

```bash
npx shadcn@latest add @kumi/callout
```

## Usage

```tsx
import { Callout } from "@kumi/ui/callout"

export default function Demo() {
  return (
    <Callout variant="warning" title="Certificate expires soon" dismissible>
      The relay certificate expires in 3 days. Renew it before Friday.
    </Callout>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "info" \| "success" \| "warning" \| "error"` | `"default"` | Tone accent + glyph; chrome stays neutral |
| `size` | `"sm" \| "default"` | `"default"` | Padding and text scale |
| `title` | ReactNode | — | Heading line above the body |
| `icon` | ReactNode \| null | Tone glyph | Leading glyph; `null` suppresses it |
| `action` | ReactNode | — | Trailing action slot before the dismiss button |
| `dismissible` | boolean | `false` | Show a dismiss button that hides the callout |
| `onDismiss` | () => void | — | Called when the dismiss button is pressed |
| `children` | ReactNode | — | Body copy |

## Accessibility

- Rendered with `role="note"` and `aria-live="polite"`: it informs without interrupting. Reach for an alert pattern only when the message must be announced immediately.
- The glyph is decorative (`aria-hidden`); the title and copy carry the meaning.
- The dismiss button is a real `Button` with an accessible name and a visible focus ring; keyboard users can tab to it and dismiss with Enter/Space.
- Tone is never carried by colour alone — the glyph and words differ per variant.

## Motion

- Dismissing plays a staged exit (`s02-pop-out`, faster than the entrance) while the notice stays mounted with `data-closed`; it unmounts after the tween. Re-toggling restarts from the current state.
- The entrance settles with `s02-pop-in`; hover, focus and press use eased 150–250ms tweens (`--ease-snappy`).
- `prefers-reduced-motion` collapses both to their end state.

## When to use

- Inline guidance inside articles, settings and forms: prerequisites, expiries, degraded states, confirmations.

## When not to use

- Whole-panel empty/error/loading states — use the matching `*-frame`. One-off transient confirmations — use a toast.
