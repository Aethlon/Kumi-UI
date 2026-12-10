# Date Presets

Chips for common periods that emit a start and end `Date`.

## When to use

quick reporting or filter periods

- Do not use it for typing exact dates; use a date picker there.

## Installation

```tsx
import { DatePresets } from "@kumi/ui/date-presets"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `referenceDate` | `Date` | today | Anchor for relative presets such as Last 7 days |
| `value` / `defaultValue` | `string` | `""` | Selected preset id |
| `onValueChange` / `onChange` | `(selection: DatePresetSelection) => void` | — | Fires with `{ id, label, start, end }` |
| `className` | `string` | â€” | Merged after the component classes |

## Variants

`default` and `quiet` presentations in `sm` and `md` sizes, all on semantic tokens.

## Accessibility

Presets (Today, Yesterday, Last 7/30 days, This month, Year to date) are computed from `referenceDate` at start/end of day, so results are deterministic in tests. Chips are press buttons with `aria-pressed`; the selected range shows in dotmatrix.

- Do: pair every instance with a visible label and keep selections announced by the control itself.
- Do not: remove the focus-visible ring, or rely on color alone to convey the selected state.

## Do / Don't

- Do keep `options` short enough to scan on a 390px viewport, or filter them.
- Don't use this control for free-form long text; use a text field instead.
