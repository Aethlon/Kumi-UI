# Currency input

Money field that formats on blur, commits a numeric value, and validates min/max bounds.

## Installation

```bash
npx shadcn@latest add @kumi/currency-input
```

## Usage

```tsx
import { CurrencyInput } from "@kumi/ui/currency-input"

export default function CurrencyInputDemo() {
  return <CurrencyInput label="Budget" currency="USD" hint="Formatted into your currency on blur." />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string \| number \| null` | — | Number formats on blur; text shows raw while editing. |
| `currency` / `locale` | string | `"USD"` / `"en-US"` | Intl currency formatting. |
| `min` / `max` | number | — | Bounds validated after blur with formatted messages. |
| `onValueChange` | `(value: number \| null) => void` | — | Commit callback fired on blur. |
| `label` / `hint` / `error` | string | — | Label, `aria-describedby` hint, controlled error. |
| `size` | `"default" \| "sm"` | `"default"` | Field scale. |

Native attributes are forwarded to the underlying control. `className` merges onto the root wrapper; `inputClassName` merges onto the input (input variants only).

## Accessibility

- The visible label is linked with `htmlFor`/`id`; the amount uses a dotmatrix (mono) readout with `inputMode=decimal` so mobile shows a numeric keypad.
- Invalid state uses `aria-invalid` plus a text message with `role="alert"` — never colour alone.
- Focus-visible rings stay visible on every interactive element; transitions are eased tweens (`--ease-snappy`) and collapse under `prefers-reduced-motion`.

## Motion

- Hover/focus transitions use `duration-200` with `var(--ease-snappy)`; the valid check uses `s02-pop-in`, and the hint/error line reveals with a staged `grid-template-rows: 0fr → 1fr` + opacity tween (`--ease-smooth`) on `data-open`.
- The field group is at least 44px tall on touch widths and stays inside 390px; valid/error state is a printed word/message plus its icon/dot, never colour alone.
- The example autoplays a calm 2.6s loop through amounts, pauses on hover/focus, hands over permanently on first interaction, cleans up its timers, and stays static under `prefers-reduced-motion`.

## When to use

- Prices, budgets, balances and any amount that should commit as a number.

## When not to use

- Free-form numeric text that must stay unformatted while typing — use NumberInput.
- Without a visible label — placeholder text is never the only label.

## Related

- [Input](#/docs/input) — Input
- [Input group](#/docs/input-group) — Input group
