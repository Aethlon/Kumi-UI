# Native select

The platform select, restyled to match the system. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/native-select
```

## Usage

```tsx
import { NativeSelect, NativeSelectOption } from "@kumi/ui/native-select"

export default function NativeSelectDemo() {
  return (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="demo-native">Relay channel</Label>
      <NativeSelect id="demo-native" defaultValue="0420">
        <NativeSelectOption value="0420">RELAY-0420</NativeSelectOption>
        <NativeSelectOption value="013f">RELAY-013F</NativeSelectOption>
        <NativeSelectOption value="b77c">RELAY-B77C</NativeSelectOption>
      </NativeSelect>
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

- [`slider`](#/docs/slider) — Slider
- [`calendar`](#/docs/calendar) — Calendar

## Micro-interactions

- The select is 44px tall (both sizes) and presses at scale(0.99) over 150ms (`--ease-snappy`); hover/focus equivalents always accompany press feedback.
- The chevron rotates 180° over 200ms while the select has focus (`group-focus-within`), so the open state reads without relying on the native menu.
- The example autoplays a calm 2.6s loop through the relay channels with a printed `CHANNEL / …` readout; it pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.
