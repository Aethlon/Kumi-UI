# Error Frame

A bordered error frame for a panel-scale failure. It composes the Empty primitive with a rose signal, heading, explanation and a retry action announced with `role="alert"`.

## Installation

```bash
npx shadcn@latest add @kumi/error-frame
```

## Usage

```tsx
import { ErrorFrame } from "@kumi/ui/error-frame"

export default function Demo() {
  return (
    <ErrorFrame onAction={() => undefined} actionLabel="Try again">
      Could not reach the relay.
    </ErrorFrame>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | ReactNode | `"Error"` | Dotmatrix eyebrow beside the signal dot |
| `title` | ReactNode \| null | "Something went wrong" | Heading under the label; `null` hides it |
| `description` | ReactNode | — | Body copy; falls back to `children` |
| `children` | ReactNode | — | Body copy under the heading |
| `action` | ReactNode | — | Custom action slot; overrides `onAction` |
| `onAction` | MouseEventHandler | — | Renders the built-in Empty action button |
| `actionLabel` | ReactNode | `"Try again"` | Text of the built-in action button |
| `icon` | ReactNode \| null | Frame glyph | Leading medallion glyph; `null` suppresses it |
| `variant` | `"default" \| "quiet"` | `"default"` | Card frame, or transparent quiet frame |
| `size` | `"sm" \| "default"` | `"default"` | Padding scale |

## Accessibility

- Rendered with `role="alert"`; `error-frame` interrupts like an alert, the rest inform without stealing focus.
- The signal dot is decorative colour plus a pulse and is hidden from assistive tech; the label and heading carry the meaning.
- The pulse uses `motion-safe:` so it collapses under `prefers-reduced-motion`.
- The built-in action is a real button with a visible focus ring.

## When to use

- A whole panel or page section failed to load or run and the user must see it and retry.

## When not to use

- A form field or single control is invalid — use field errors or an inline `Alert`.
