# Datetime field

Native datetime-local field with bounds validation and linked label, hint and error. Built on the shared Input/InputGroup primitives with semantic tokens only.

## Installation

```bash
npx shadcn@latest add @kumi/datetime-field
```

## Usage

```tsx
import { DatetimeField } from "@kumi/ui/datetime-field"

export default function DatetimeFieldDemo() {
  return <DatetimeField label="Starts at" required hint="Date and local start time." />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | — | Visible label linked to the control via `htmlFor`. |
| `hint` | string | — | Helper text referenced by `aria-describedby`. |
| `error` | string | — | Controlled error; wins over built-in validation, sets `aria-invalid`. |
| `required` | boolean | `false` | Native `required`, plus an empty-value message after blur. |
| `size` | `"default" | "sm"` | `"default"` | Field scale. |
| `inputClassName` | string | — | Extra classes on the underlying input. |
| `onValueChange` | `(value: string) => void` | — | Fires on every keystroke with the raw value. |
| `min` / `max` | string | — | Native bounds (`YYYY-MM-DDTHH:MM`); out-of-range values validate after blur. |
| `step` | number \| string | — | Forwarded to the native control (seconds when set). |

Native input attributes (`id`, `name`, `disabled`, `placeholder`, `autoComplete`, event handlers) are forwarded to the input element. `className` merges onto the root wrapper.

## Accessibility

- The visible `label` is linked with `htmlFor`/`id`; `hint` and `error` are wired through `aria-describedby`.
- Invalid state uses `aria-invalid` plus a text message with `role="alert"` — never colour alone. A warning/valid icon reinforces the state.
- Validation messages appear after blur (when the field is touched) so typing is never interrupted; a controlled `error` shows immediately.
- Focus-visible rings come from the Input primitive; transitions are eased tweens (`--ease-snappy`) and collapse under `prefers-reduced-motion`.

## Motion

- Hover/focus background transitions use `duration-200` with `var(--ease-snappy)`; the valid-state icon uses the token `s02-pop-in` keyframe.
- No layout shift on state change beyond the hint/error line the consumer opts into.

## When to use

- Single-moment scheduling: launches, deadlines and appointments.
- Pair with the built-in label/hint/error wiring, or wrap in a Field — not both.

## When not to use

- Separate start/end picking or timezone-aware instants — compose DateField + TimeField or convert to UTC first.
- Without a visible label — the placeholder is never the only label.

## Related

- [Input](#/docs/input) — Input
- [Input group](#/docs/input-group) — Input group
