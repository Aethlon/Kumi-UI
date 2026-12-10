# Price Range

Covered min/max numeric inputs that keep the range ordered and show a readout.

## When to use

price filters with typed bounds

- Do not use it for continuous sliders; use Range Slider there.

## Installation

```tsx
import { PriceRange } from "@kumi/ui/price-range"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `minLimit` / `maxLimit` | `number` | `0` / `1000` | Absolute bounds for both inputs |
| `value` / `defaultValue` | `{ min, max }` | `{ minLimit, maxLimit }` | Controlled or uncontrolled range |
| `onValueChange` | `(range: PriceRangeValue) => void` | — | Fires with the clamped range |
| `className` | `string` | â€” | Merged after the component classes |

## Variants

`default` and `quiet` presentations in `sm` and `md` sizes, all on semantic tokens.

## Accessibility

Each input is labelled Min/Max and clamps against the other bound, so min never exceeds max. The fill bar and the dotmatrix readout mirror the same values, announced via a polite status line.

- Do: pair every instance with a visible label and keep selections announced by the control itself.
- Do not: remove the focus-visible ring, or rely on color alone to convey the selected state.

## Do / Don't

- Do keep `options` short enough to scan on a 390px viewport, or filter them.
- Don't use this control for free-form long text; use a text field instead.
