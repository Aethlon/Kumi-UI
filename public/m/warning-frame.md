# Warning Frame

A bordered warning frame for a persistent condition that needs a human glance. It composes the Empty primitive with an amber signal dot and label, body copy and an optional acknowledgement action; pass `title` for a heading above the copy.

## Installation

```bash
npx shadcn@latest add @kumi/warning-frame
```

## Usage

```tsx
import { WarningFrame } from "@kumi/ui/warning-frame"

export default function Demo() {
  return (
    <WarningFrame onAction={() => undefined} actionLabel="Acknowledge">
      Certificate expires soon.
    </WarningFrame>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | ReactNode | `"Attention needed"` | Dotmatrix eyebrow beside the signal dot |
| `title` | ReactNode \| null | — (label only) | Heading under the label; `null` hides it |
| `description` | ReactNode | — | Body copy; falls back to `children` |
| `children` | ReactNode | — | Body copy under the heading |
| `action` | ReactNode | — | Custom action slot; overrides `onAction` |
| `onAction` | MouseEventHandler | — | Renders the built-in Empty action button |
| `actionLabel` | ReactNode | `"Acknowledge"` | Text of the built-in action button |
| `icon` | ReactNode \| null | Frame glyph | Leading medallion glyph; `null` suppresses it |
| `variant` | `"default" \| "quiet"` | `"default"` | Card frame, or transparent quiet frame |
| `size` | `"sm" \| "default"` | `"default"` | Padding scale |

## Accessibility

- Rendered with `role="note"`; `error-frame` interrupts like an alert, the rest inform without stealing focus.
- The signal dot is decorative colour plus a pulse and is hidden from assistive tech; the label and heading carry the meaning.
- The pulse uses `motion-safe:` so it collapses under `prefers-reduced-motion`.
- The built-in action is a real button with a visible focus ring.

## When to use

- A whole panel carries a standing condition: expiring credentials, stale sync, a degraded node.

## When not to use

- Blocking failures that must interrupt — use `error-frame` or an alert; successes use `success-frame`.
