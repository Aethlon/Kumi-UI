# Info Frame

A bordered informational frame for panel-scale context the user should read before continuing. It composes the Empty primitive with a sky signal, heading, copy and an optional acknowledgement action.

## Installation

```bash
npx shadcn@latest add @kumi/info-frame
```

## Usage

```tsx
import { InfoFrame } from "@kumi/ui/info-frame"

export default function Demo() {
  return (
    <InfoFrame onAction={() => undefined} actionLabel="Got it">
      Shortcuts follow your layout.
    </InfoFrame>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | ReactNode | `"Info"` | Dotmatrix eyebrow beside the signal dot |
| `title` | ReactNode \| null | "Good to know" | Heading under the label; `null` hides it |
| `description` | ReactNode | — | Body copy; falls back to `children` |
| `children` | ReactNode | — | Body copy under the heading |
| `action` | ReactNode | — | Custom action slot; overrides `onAction` |
| `onAction` | MouseEventHandler | — | Renders the built-in Empty action button |
| `actionLabel` | ReactNode | `"Got it"` | Text of the built-in action button |
| `icon` | ReactNode \| null | Frame glyph | Leading medallion glyph; `null` suppresses it |
| `variant` | `"default" \| "quiet"` | `"default"` | Card frame, or transparent quiet frame |
| `size` | `"sm" \| "default"` | `"default"` | Padding scale |

## Accessibility

- Rendered with `role="note"`; `error-frame` interrupts like an alert, the rest inform without stealing focus.
- The signal dot is decorative colour plus a pulse and is hidden from assistive tech; the label and heading carry the meaning.
- The pulse uses `motion-safe:` so it collapses under `prefers-reduced-motion`.
- The built-in action is a real button with a visible focus ring.

## When to use

- A whole panel needs context up front: a migration, a new behaviour, or a prerequisite.

## When not to use

- A short hint beside a control — use `Hint`, `Tip` or `Note` inline instead.
