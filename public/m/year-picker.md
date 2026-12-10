# Year picker

Self-contained year grid panel with decade stepping and Clear/This year actions.

## Installation

```bash
npx shadcn@latest add @kumi/year-picker
```

## Usage

```tsx
import { YearPicker } from "@kumi/ui/year-picker"

export default function YearPickerDemo() {
  return <YearPicker label="Fiscal year" hint="Pick a year, step decades with the arrows." />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `number \| null` | — | Selected year. |
| `onValueChange` | `(year: number \| null) => void` | — | Committed year (null on Clear). |
| `min` / `max` | number | — | Year bounds; cells outside are disabled. |
| `label` / `hint` / `error` | string | — | Label, `aria-describedby` hint, controlled error. |
| `required` / `disabled` | boolean | `false` | Asterisk + empty message; disabled trigger. |
| `placeholder` | string | `"Select year"` | Trigger text when empty. |
| `size` | `"default" \| "sm"` | `"default"` | Field scale. |

Native attributes are forwarded to the underlying control. `className` merges onto the root wrapper; `inputClassName` merges onto the input (input variants only).

## Accessibility

- The trigger is a real button with `aria-haspopup=dialog`, `aria-expanded` and an `aria-labelledby` label; the panel is a `role=dialog` grid of toggle buttons (`aria-pressed`, `aria-current=date` on the current year). Escape closes and refocuses, click-outside closes, and focus rings stay visible.
- Invalid state uses `aria-invalid` plus a text message with `role="alert"` — never colour alone.
- Focus-visible rings stay visible on every interactive element; transitions are eased tweens (`--ease-snappy`) and collapse under `prefers-reduced-motion`.

## Motion

- Hover/focus transitions use `duration-200` with `var(--ease-snappy)`; pop-in uses the token `s02-pop-in` keyframe.
- No layout shift on state change beyond the hint/error line the consumer opts into.

## When to use

- Fiscal years, graduation years, model years and any year-precision field.

## When not to use

- Full dates (DateField) or free-form year typing.
- Without a visible label — placeholder text is never the only label.

## Related

- [Input](#/docs/input) — Input
- [Input group](#/docs/input-group) — Input group
