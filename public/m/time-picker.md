# Time picker

Hour and minute picker in a popover. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/time-picker
```

## Usage

```tsx
import { TimePicker } from "@kumi/ui/time-picker"

export default function TimePickerDemo() {
  return (
    <Field label="Start time">
      <TimePicker defaultValue="08:41" />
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

- The popover is the shared Base UI surface: it enters/exits with `s02-menu-in`/`s02-menu-out` on `data-open`/`data-closed` (menu tier, `--ease-spring` overshoot bezier reserved for popovers) and caps at `100vw − 1.5rem` with safe-area padding on phones.
- The trigger (44px touch height, press scale) carries `data-value`; the draft readout pops on change (`time-picker-draft`); preset chips are 44px targets with press scale, a brand dot indicator, and `aria-pressed` as the printed state. Cancel/Select discard/commit the draft.
- All tweens collapse under `prefers-reduced-motion`.

## When to use

- Settings, auth, agent configuration and search.
- Pair with Field for label, hint and error handling.

## When not to use

- For one-off inline edits in a table — use a ghost input instead.
- Without a visible label — pair it with Field or Label.

## Related

- [`date-time-picker`](#/docs/date-time-picker) — Date time picker
- [`mask-input`](#/docs/mask-input) — Mask input
