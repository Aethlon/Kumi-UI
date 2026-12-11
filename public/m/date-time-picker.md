# Date time picker

Calendar date plus hour and minute in one popover. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/date-time-picker
```

## Usage

```tsx
import { DateTimePicker } from "@kumi/ui/date-time-picker"

export default function DateTimePickerDemo() {
  return (
    <Field label="Scheduled run">
      <DateTimePicker defaultValue={new Date(2026, 11, 9, 8, 41)} />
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

- The popover stages in/out with `s02-menu-in` / `s02-menu-out` on `data-open` / `data-closed`, capped at `100vw` for 390px; the trigger label and the draft header tween with `s02-pop-in` keyed by value, with a `--brand` dot beside the printed draft.
- Trigger, hour/minute selects, and Done are at least 44px tall on touch widths; hover/focus/press use 150–200ms `--ease-snappy` and collapse under `prefers-reduced-motion`.
- The example autoplays a calm 2.6s loop through date-times, pauses on hover/focus, hands over permanently on first interaction (including inside the popover), cleans up its timers, and stays static under `prefers-reduced-motion`.

## When to use

- Settings, auth, agent configuration and search.
- Pair with Field for label, hint and error handling.

## When not to use

- For one-off inline edits in a table — use a ghost input instead.
- Without a visible label — pair it with Field or Label.

## Related

- [`mask-input`](#/docs/mask-input) — Mask input
- [`date-picker`](#/docs/date-picker) — Date picker
