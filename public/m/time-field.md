# Time field

Native time field with bounds validation and a linked label, hint and error. Built on the shared Input/InputGroup primitives with semantic tokens only.

## Installation

```bash
npx shadcn@latest add @kumi/time-field
```

## Usage

```tsx
import { TimeField } from "@kumi/ui/time-field"

export default function TimeFieldDemo() {
  return <TimeField label="Start time" hint="Local time for the event." />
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
| `min` / `max` | string | — | Native bounds (`HH:MM`); out-of-range values validate after blur. |
| `step` | number \| string | — | Forwarded to the native control (seconds when set). |

Native input attributes (`id`, `name`, `disabled`, `placeholder`, `autoComplete`, event handlers) are forwarded to the input element. `className` merges onto the root wrapper.

## Accessibility

- The visible `label` is linked with `htmlFor`/`id`; `hint` and `error` are wired through `aria-describedby`.
- Invalid state uses `aria-invalid` plus a text message with `role="alert"` — never colour alone. A warning/valid icon reinforces the state.
- Validation messages appear after blur (when the field is touched) so typing is never interrupted; a controlled `error` shows immediately.
- Focus-visible rings come from the Input primitive; transitions are eased tweens (`--ease-snappy`) and collapse under `prefers-reduced-motion`.

## Motion

- The hint/error line reveals in a staged `grid-template-rows: 0fr → 1fr` tween (200ms, `--ease-snappy`, `data-state` on `time-field-message`) instead of snapping; the valid (`--rx-emerald`) and error icons pop in over 200ms on `time-field-status`, always paired with the printed message.
- Hover/focus background transitions use `duration-200` with `var(--ease-snappy)`; the field is at least 44px tall on touch screens.
- Everything collapses to the instant end state under `prefers-reduced-motion`.

## When to use

- Start times, opening hours and reminder times of day.
- Pair with the built-in label/hint/error wiring, or wrap in a Field — not both.

## When not to use

- Durations or relative times — use a duration control instead.
- Without a visible label — the placeholder is never the only label.

## Related

- [Input](#/docs/input) — Input
- [Input group](#/docs/input-group) — Input group
