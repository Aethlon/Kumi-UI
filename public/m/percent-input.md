# Percent input

Percentage field that formats on blur, commits percentage points as a number, and validates its range.

## Installation

```bash
npx shadcn@latest add @kumi/percent-input
```

## Usage

```tsx
import { PercentInput } from "@kumi/ui/percent-input"

export default function PercentInputDemo() {
  return <PercentInput label="Discount" hint="Between 0% and 100%." />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string \| number \| null` | — | Percentage points; formatted with % on blur. |
| `decimals` | number | `2` | Decimal places kept on format. |
| `min` / `max` | number | `0` / `100` | Range validated after blur. |
| `onValueChange` | `(value: number \| null) => void` | — | Commit callback fired on blur. |
| `label` / `hint` / `error` | string | — | Label, `aria-describedby` hint, controlled error. |
| `size` | `"default" \| "sm"` | `"default"` | Field scale. |

Native attributes are forwarded to the underlying control. `className` merges onto the root wrapper; `inputClassName` merges onto the input (input variants only).

## Accessibility

- The visible label is linked with `htmlFor`/`id`; the value uses a dotmatrix (mono) readout with `inputMode=decimal` for mobile numeric keys.
- Invalid state uses `aria-invalid` plus a text message with `role="alert"` — never colour alone.
- Focus-visible rings stay visible on every interactive element; transitions are eased tweens (`--ease-snappy`) and collapse under `prefers-reduced-motion`.

## Motion

- Hover/focus transitions use `duration-200` with `var(--ease-snappy)`; pop-in uses the token `s02-pop-in` keyframe.
- No layout shift on state change beyond the hint/error line the consumer opts into.

## When to use

- Discounts, rates, progress thresholds and share-of-total values between 0% and 100%.

## When not to use

- Multipliers above 100% or fractions (0.42) — pass custom min/max or store the fraction yourself.
- Without a visible label — placeholder text is never the only label.

## Related

- [Input](#/docs/input) — Input
- [Input group](#/docs/input-group) — Input group
