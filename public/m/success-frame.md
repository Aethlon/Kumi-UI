# Success Frame

A bordered success frame for a completed panel-scale action. It composes the Empty primitive with an emerald signal, heading, confirmation copy and an optional continue action.

## Installation

```bash
npx shadcn@latest add @kumi/success-frame
```

## Usage

```tsx
import { SuccessFrame } from "@kumi/ui/success-frame"

export default function Demo() {
  return (
    <SuccessFrame onAction={() => undefined} actionLabel="Continue">
      Your changes are live.
    </SuccessFrame>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | ReactNode | `"Success"` | Dotmatrix eyebrow beside the signal dot |
| `title` | ReactNode \| null | "All done" | Heading under the label; `null` hides it |
| `description` | ReactNode | — | Body copy; falls back to `children` |
| `children` | ReactNode | — | Body copy under the heading |
| `action` | ReactNode | — | Custom action slot; overrides `onAction` |
| `onAction` | MouseEventHandler | — | Renders the built-in Empty action button |
| `actionLabel` | ReactNode | `"Continue"` | Text of the built-in action button |
| `icon` | ReactNode \| null | Frame glyph | Leading medallion glyph; `null` suppresses it |
| `variant` | `"default" \| "quiet"` | `"default"` | Card frame, or transparent quiet frame |
| `size` | `"sm" \| "default"` | `"default"` | Padding scale |

## Accessibility

- Rendered with `role="status"`; `error-frame` interrupts like an alert, the rest inform without stealing focus.
- The signal dot is decorative colour plus a calm breathe and is hidden from assistive tech; the label and heading carry the meaning.
- The breathe collapses under `prefers-reduced-motion`; the check glyph and heading settle to their final state instead of animating.
- The built-in action is a real button with a visible focus ring and a 44px target on coarse pointers.

## Motion

- The check glyph pops once per heading change and the heading crossfades in (`s02-list-in`).
- The example autoplays the confirmation copy (~2.6s), pauses on hover or focus, hands over permanently on interaction, and stays static under reduced motion.

## When to use

- A multi-step panel flow just finished and needs a clear confirmation state with a next step.

## When not to use

- A transient confirmation would do — a toast is calmer for one-off saves.
