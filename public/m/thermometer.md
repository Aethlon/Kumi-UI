# Thermometer

Vertical thermometer with a tube, bulb, interval ticks, and a dotmatrix readout. `tone="auto"` (default) colors the fill sky (cold), emerald (mild), amber (warm), and rose (hot) by fill percentage.

## Installation

```bash
npx shadcn@latest add @kumi/thermometer
```

## Usage

```tsx
import { Thermometer } from "@kumi/ui/thermometer"

export function ThermometerDemo() {
  return <Thermometer value={21.5} label="Ambient" variant="boxed" />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Temperature between `min` and `max` (clamped) |
| `min` / `max` | `number` | `-10` / `50` | Range |
| `label` | `string` | `"Temperature"` | Accessible name and heading |
| `unit` | `string` | `"°C"` | Unit appended to the readout |
| `ticks` | `number` | `5` | Interval marks beside the tube |
| `showValue` | `boolean` | `true` | Numeric readout |
| `variant` | `"default" \| "boxed"` | `"default"` | Bare instrument or card shell |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Tube height |
| `tone` | cva tone | `"auto"` | Fill color, or derived by percentage |

## Accessibility

- Root carries `role="meter"` with `aria-valuenow` (raw clamped value), `aria-valuemin`, `aria-valuemax`, `aria-label`, and `aria-valuetext` with the unit.
- The tube, bulb, and ticks are decorative; the value, min, and max are visible text.

## Motion

- Fill height tweens with the smooth ease over `--duration-layout`; `prefers-reduced-motion` collapses it via the token layer.

## When to use

- Single temperature probes: racks, greenhouses, device thermals.

## When not to use

- For a bounded share of a budget — use `LevelMeter`. For degrees with a dial — use `RadialGauge`.
