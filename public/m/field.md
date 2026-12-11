# Field

Label, hint and error frame wired to any control. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/field
```

## Usage

```tsx
import { Field } from "@kumi/ui/field"

export default function FieldDemo() {
  return (
    <div className="grid max-w-sm gap-4">
      <Field label="Relay name" required hint="Shown in telemetry.">
        <Input placeholder="RELAY-0420" />
      </Field>
      <Field label="Callsign" error="Callsign is already registered.">
        <Input defaultValue="AETHLON-02" aria-invalid />
      </Field>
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

## When to use

- Settings, auth, agent configuration and search.
- Pair with Field for label, hint and error handling.

## When not to use

- For one-off inline edits in a table — use a ghost input instead.
- Without a visible label — pair it with Field or Label.

## Related

- [`file-upload`](#/docs/file-upload) — File upload
- [`date-range-picker`](#/docs/date-range-picker) — Date range picker

## Motion & state

The root carries `data-state="default | hint | error"` (plus `data-required`), the rose required asterisk pairs with visually-hidden "(required)" text, and hint/error swap through a staged `grid-rows 0fr -> 1fr` reveal with an `s02-pop-in` error entrance. Motion collapses under `prefers-reduced-motion`. The example autoplays a calm 2.6s cycle (error clearing to an available hint), pauses on hover/focus, and hands over permanently on first interaction.
