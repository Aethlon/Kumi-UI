# Seat Picker

A Quantity Stepper plus per-seat pricing with a live total readout.

## When to use

choosing team seats on a pricing page

- Do not use it for generic counts without pricing.

## Installation

```tsx
import { SeatPicker } from "@kumi/ui/seat-picker"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `pricePerSeat` | `number` | — | Price charged per seat |
| `minSeats` / `maxSeats` | `number` | `1` / `50` | Seat bounds passed to the stepper |
| `value` / `defaultValue` | `number` | `1` | Controlled or uncontrolled seat count |
| `onValueChange` | `(seats: number) => void` | — | Fires when the seat count changes |
| `className` | `string` | â€” | Merged after the component classes |

## Variants

`default` and `quiet` presentations in `sm` and `md` sizes, all on semantic tokens.

## Accessibility

Built on Quantity Stepper, so keyboard stepping and bounds work the same way. The per-seat line and total render in dotmatrix and the total is a polite status, so screen readers hear changes.

- Do: pair every instance with a visible label and keep selections announced by the control itself.
- Do not: remove the focus-visible ring, or rely on color alone to convey the selected state.

## Do / Don't

- Do keep `options` short enough to scan on a 390px viewport, or filter them.
- Don't use this control for free-form long text; use a text field instead.
