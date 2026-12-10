# Empty Frame

A bordered empty-state frame for a panel or page section with no content yet. It composes the Empty primitive inside matte card chrome, with a muted tray glyph, dotmatrix label, heading, copy and an optional action.

## Installation

```bash
npx shadcn@latest add @kumi/empty-frame
```

## Usage

```tsx
import { EmptyFrame } from "@kumi/ui/empty-frame"

export default function Demo() {
  return (
    <EmptyFrame onAction={() => undefined} actionLabel="Create a project">
      Nothing here yet.
    </EmptyFrame>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | ReactNode | `"Empty"` | Dotmatrix eyebrow beside the signal dot |
| `title` | ReactNode \| null | "Nothing here yet" | Heading under the label; `null` hides it |
| `description` | ReactNode | — | Body copy; falls back to `children` |
| `children` | ReactNode | — | Body copy under the heading |
| `action` | ReactNode | — | Custom action slot; overrides `onAction` |
| `onAction` | MouseEventHandler | — | Renders the built-in Empty action button |
| `actionLabel` | ReactNode | `"Create a project"` | Text of the built-in action button |
| `icon` | ReactNode \| null | Frame glyph | Leading medallion glyph; `null` suppresses it |
| `variant` | `"default" \| "quiet"` | `"default"` | Card frame, or transparent quiet frame |
| `size` | `"sm" \| "default"` | `"default"` | Padding scale |

## Accessibility

- Rendered with `role="note"`; `error-frame` interrupts like an alert, the rest inform without stealing focus.
- The signal dot is decorative colour plus a pulse and is hidden from assistive tech; the label and heading carry the meaning.
- The pulse uses `motion-safe:` so it collapses under `prefers-reduced-motion`.
- The built-in action is a real button with a visible focus ring.

## When to use

- A whole panel or page region is empty and needs a next step, not just an inline placeholder line.

## When not to use

- A single list row or table cell is empty — use plain muted text or `Empty` without the frame.
