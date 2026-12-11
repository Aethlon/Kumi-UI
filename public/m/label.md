# Label

Accessible form label tied to a control. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/label
```

## Usage

```tsx
import { Label } from "@kumi/ui/label"

export default function LabelDemo() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="demo-label">Grid address</Label>
      <Input id="demo-label" placeholder="AETH.GRID/02" />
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

- Focus and hover transitions run at duration-micro with ease-snappy; invalid state swaps the ring, not the layout.
- No layout shift on state change — color and shadow only.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## Interaction

- Colour and opacity tween with `--ease-snappy` (150ms) when the paired control is focused, disabled (`group-data-[disabled=true]`) or peer-disabled, collapsing to the end state under reduced motion.

## When to use

- Settings, auth, agent configuration and search.
- Pair with Field for label, hint and error handling.

## When not to use

- For one-off inline edits in a table — use a ghost input instead.
- Without a visible label — pair it with Field or Label.

## Related

- [`field`](#/docs/field) — Field
- [`file-upload`](#/docs/file-upload) — File upload
