# Loading Frame

A bordered loading frame for a panel-scale operation in progress. It composes the Empty primitive with the Spinner, a brand signal dot, heading, copy and an optional cancel action.

## Installation

```bash
npx shadcn@latest add @kumi/loading-frame
```

## Usage

```tsx
import { LoadingFrame } from "@kumi/ui/loading-frame"

export default function Demo() {
  return (
    <LoadingFrame onAction={() => undefined} actionLabel="Cancel">
      Indexing your files.
    </LoadingFrame>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | ReactNode | `"Loading"` | Dotmatrix eyebrow beside the signal dot |
| `title` | ReactNode \| null | "Working on it" | Heading under the label; `null` hides it |
| `description` | ReactNode | — | Body copy; falls back to `children` |
| `children` | ReactNode | — | Body copy under the heading |
| `action` | ReactNode | — | Custom action slot; overrides `onAction` |
| `onAction` | MouseEventHandler | — | Renders the built-in Empty action button |
| `actionLabel` | ReactNode | `"Cancel"` | Text of the built-in action button |
| `icon` | ReactNode \| null | Frame glyph | Leading medallion glyph; `null` suppresses it |
| `variant` | `"default" \| "quiet"` | `"default"` | Card frame, or transparent quiet frame |
| `size` | `"sm" \| "default"` | `"default"` | Padding scale |

## Accessibility

- Rendered with `role="status"`; `error-frame` interrupts like an alert, the rest inform without stealing focus.
- The signal dot is decorative colour plus a pulse and is hidden from assistive tech; the label and heading carry the meaning.
- The pulse uses `motion-safe:` so it collapses under `prefers-reduced-motion`.
- The built-in action is a real button with a visible focus ring and a 44px touch target below `sm`.
- The label, heading, copy and action stage their entrance (`s02-pop-in`, keyed by content so a change re-plays); the example autoplays the loading script, pausing on hover/focus, handing over on interaction and parking under `prefers-reduced-motion`.

## When to use

- A whole panel or page section is blocked on a load or job and users need to know work is happening.

## When not to use

- A single button or inline control is busy — use the button loading state or `Spinner` inline.
