# Radial Gauge

270° radial gauge with a filled arc, major tick marks, a needle, and a dotmatrix readout. `tone="auto"` (default) turns the arc emerald below 65%, amber from 65%, and rose from 85%.

## Installation

```bash
npx shadcn@latest add @kumi/radial-gauge
```

## Usage

```tsx
import { RadialGauge } from "@kumi/ui/radial-gauge"

export function RadialGaugeDemo() {
  return <RadialGauge value={64} label="Throttle" />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Raw value between `min` and `max` (clamped) |
| `min` / `max` | `number` | `0` / `100` | Range |
| `label` | `string` | `"Gauge"` | Accessible name, shown between the min/max labels |
| `unit` | `string` | `"%"` | Unit appended to the readout |
| `ticks` | `number` | `10` | Major tick intervals around the arc |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | SVG box width |
| `tone` | cva tone | `"auto"` | Arc color; `auto` derives it from the percentage |

## Accessibility

- Root carries `role="meter"` with `aria-valuenow` (raw clamped value), `aria-valuemin`, `aria-valuemax`, `aria-label`, and `aria-valuetext` with the unit.
- The SVG is `aria-hidden`; min/max and the current value are visible text.
- With `tone="auto"` the arc tone is always paired with a printed word (`OK` below 65%, `Warning` from 65%, `Critical` from 85%), so colour is never the only signal.

## Motion

- Arc and needle tween with the smooth ease over `--duration-layout`; `prefers-reduced-motion` collapses both via the token layer.

## When to use

- Dial-style utilization, throttle, pressure, and saturation readouts.

## When not to use

- For a compact percentage — use `ProgressRing`. For a semicircular arc in a card — use `GaugeCard`.
