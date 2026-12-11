# Form field

Labelled control with required and optional states, errors, hints and a character counter. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/form-field
```

## Usage

```tsx
import { FormField } from "@kumi/ui/form-field"

export default function FormFieldDemo() {
  const [relayName, setRelayName] = React.useState("RELAY-0420")
  const [summary, setSummary] = React.useState("Weekly sync notes for the relay team.")
  const [callsign, setCallsign] = React.useState("AETHLON-02")

  return (
    <div className="grid w-full max-w-sm gap-4">
      <FormField
        label="Relay name"
        required
        maxLength={24}
        value={relayName}
        hint="Shown in telemetry and status pages."
      >
        <Input
          value={relayName}
          onChange={(event) => setRelayName(event.target.value)}
          placeholder="RELAY-0420"
        />
      </FormField>
      <FormField
        label="Summary"
        optional
        maxLength={140}
        value={summary}
    // …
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

- [`input`](#/docs/input) — Input
- [`textarea`](#/docs/textarea) — Textarea

## Motion & state

The root carries `data-state="default | hint | error"`; hint/error (and the counter row) reveal through a staged `grid-rows 0fr -> 1fr` container with an `s02-pop-in` error entrance. The character counter pops on change and turns rose with `data-over-limit` past the limit — the printed count always carries the meaning. Motion collapses under `prefers-reduced-motion`. The example autoplays a calm 2.6s cycle (registered error clearing to an available hint), pauses on hover/focus, and hands over permanently on first interaction.
