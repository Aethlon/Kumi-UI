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

- The panel is a floating surface with staged motion: it enters with `s02-menu-in` on `data-open` and exits with the faster `s02-menu-out` on `data-closed`, unmounting only after the exit finishes (instant under reduced motion).
- Hover/focus transitions use `duration-200` with `var(--ease-snappy)`; the committed year on the trigger and the decade label pop on change, and the hint/error line reveals with a staged `grid-template-rows: 0fr → 1fr` tween.
- Trigger, decade arrows, year cells and the Clear/This year actions are 44px touch targets with press feedback; nothing overflows at 390px.
- The example is a living demo: a deterministic ~2.6s loop cycling the committed year that pauses on hover/focus, hands over permanently on your first pick, and stays static under reduced motion.

## When to use

- Fiscal years, graduation years, model years and any year-precision field.

## When not to use

- Full dates (DateField) or free-form year typing.
- Without a visible label — placeholder text is never the only label.

## Related

- [Input](#/docs/input) — Input
- [Input group](#/docs/input-group) — Input group
