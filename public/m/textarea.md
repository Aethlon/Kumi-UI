# Textarea

Multi-line text field with the same matte surface. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/textarea
```

## Usage

```tsx
import { Textarea } from "@kumi/ui/textarea"

export default function TextareaDemo() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="demo-textarea">Operator note</Label>
      <Textarea
        id="demo-textarea"
        placeholder="Log observations for the relay operator."
        className="min-h-24"
      />
    </div>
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

- Hover/focus transitions are eased tweens (200ms `--ease-snappy` background, 220ms `--ease-smooth` shadow) with a visible `focus-visible:ring-3 focus-visible:ring-ring/50`; `aria-invalid` swaps to a destructive ring, never colour alone.
- Long content scrolls inside the textarea (`overscroll-contain`); the field is at least 64px tall, well above the 44px touch minimum.
- Transitions collapse to the instant end state under `prefers-reduced-motion` (`motion-reduce:transition-none`).

## When to use

- Settings, auth, agent configuration and search.
- Pair with Field for label, hint and error handling.

## When not to use

- For one-off inline edits in a table — use a ghost input instead.
- Without a visible label — pair it with Field or Label.

## Related

- [`search-input`](#/docs/search-input) — Search input
- [`password-input`](#/docs/password-input) — Password input
