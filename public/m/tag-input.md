# Tag input

Tokenizing input — enter or comma to add, backspace to remove. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/tag-input
```

## Usage

```tsx
import { TagInput } from "@kumi/ui/tag-input"

export default function TagInputDemo() {
  return (
    <Field label="Tags" hint="Enter or comma to add, backspace to remove.">
      <TagInput defaultTags={["telemetry", "grid"]} />
    </Field>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Always associate a Label (or Field) with the control; errors use aria-invalid with a destructive ring, not color alone.
- Focus rings stay visible; placeholder text is never the only label.
- Keyboard: `Tab` — Move between fields; `↑ ↓` — Step values in numeric and list controls.

## Motion

- Focus and hover transitions run at duration-micro with ease-snappy; invalid state swaps the ring, not the layout.
- No layout shift on state change — color and shadow only.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Settings, auth, agent configuration and search.
- Pair with Field for label, hint and error handling.

## When not to use

- For one-off inline edits in a table — use a ghost input instead.
- Without a visible label — pair it with Field or Label.

## Related

- [`time-picker`](#/docs/time-picker) — Time picker
- [`date-time-picker`](#/docs/date-time-picker) — Date time picker

## Micro-interactions

- Committing only duplicates shakes the surface once (\<=200ms, `data-shaking`, skipped under reduced motion).
- The container is 44px tall on touch widths and 120ms snappy on focus/hover fills.
- Tag chips pop in over 200ms and inherit the Chip micro-interactions: press scale(0.98), and a 500ms long-press hold with progress that arms a "Remove?" confirm (x button and Shift+F10/Delete/Escape keyboard paths included) - the hold never deletes.