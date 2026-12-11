# Date range picker

Popover range calendar with today, clear and done. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/date-range-picker
```

## Usage

```tsx
import { DateRangePicker } from "@kumi/ui/date-range-picker"

export default function DateRangePickerDemo() {
  return (
    <Field label="Reporting window">
      <DateRangePicker />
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

- The popover stages in/out with `s02-menu-in` / `s02-menu-out` on `data-open` / `data-closed`, capped at `100vw` for 390px (one month below `sm`); the trigger label and footer nights summary tween with `s02-pop-in` keyed by value, with a `--brand` dot beside the printed summary and on the selected preset (plus `aria-pressed`).
- Trigger, presets, and footer actions are at least 44px tall on touch widths; hover/focus/press use 150ms `--ease-snappy` and collapse under `prefers-reduced-motion`.
- The example autoplays a calm 2.6s loop through ranges, pauses on hover/focus, hands over permanently on first interaction (including inside the popover), cleans up its timers, and stays static under `prefers-reduced-motion`.

## When to use

- Settings, auth, agent configuration and search.
- Pair with Field for label, hint and error handling.

## When not to use

- For one-off inline edits in a table — use a ghost input instead.
- Without a visible label — pair it with Field or Label.

## Related

- [`color-picker`](#/docs/color-picker) — Color picker
- [`range-slider`](#/docs/range-slider) — Range slider
