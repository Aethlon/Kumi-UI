# Month picker

Self-contained month grid panel (YYYY-MM) with year stepping and Clear/Today actions.

## Installation

```bash
npx shadcn@latest add @kumi/month-picker
```

## Usage

```tsx
import { MonthPicker } from "@kumi/ui/month-picker"

export default function MonthPickerDemo() {
  return <MonthPicker label="Billing month" hint="Pick a month, step years with the arrows." />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string \| null` | — | "YYYY-MM" selected month. |
| `onValueChange` | `(value: string \| null) => void` | — | Committed value (null on Clear). |
| `min` / `max` | string | — | "YYYY-MM" bounds; cells outside are disabled. |
| `label` / `hint` / `error` | string | — | Label, `aria-describedby` hint, controlled error. |
| `required` / `disabled` | boolean | `false` | Asterisk + empty message; disabled trigger. |
| `placeholder` | string | `"Select month"` | Trigger text when empty. |
| `size` | `"default" \| "sm"` | `"default"` | Field scale. |

Native attributes are forwarded to the underlying control. `className` merges onto the root wrapper; `inputClassName` merges onto the input (input variants only).

## Accessibility

- The trigger is a real button with `aria-haspopup=dialog`, `aria-expanded` and an `aria-labelledby` label; the panel is a `role=dialog` grid of toggle buttons (`aria-pressed`). Escape closes and refocuses the trigger, click-outside closes, and every control keeps a visible focus ring.
- Invalid state uses `aria-invalid` plus a text message with `role="alert"` — never colour alone.
- Focus-visible rings stay visible on every interactive element; transitions are eased tweens (`--ease-snappy`) and collapse under `prefers-reduced-motion`.

## Motion

- Hover/focus transitions use `duration-200` with `var(--ease-snappy)`; pop-in uses the token `s02-pop-in` keyframe.
- No layout shift on state change beyond the hint/error line the consumer opts into.

## Interaction

- The month panel is a floating surface: it enters with `s02-menu-in` on `data-open` and plays `s02-menu-out` on `data-closed` before unmounting; hint/error lines reveal on a staged grid-rows tween and every cell and nav button is at least 44px tall on touch pointers.

## When to use

- Billing cycles, report months and expiry months at month precision.

## When not to use

- Single-day dates (DateField) or a native `<input type=month>` value — this picker emits YYYY-MM strings.
- Without a visible label — placeholder text is never the only label.

## Related

- [Input](#/docs/input) — Input
- [Input group](#/docs/input-group) — Input group
