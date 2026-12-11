# Gauge Card

Metric card that composes the shared `Gauge` arc with a raw-value header and hairline meta rows. The arc shows `value` as a percentage of `min`–`max`.

## Installation

```bash
npx shadcn@latest add @kumi/gauge-card
```

## Usage

```tsx
import { GaugeCard } from "@kumi/ui/gauge-card"

export function GaugeCardDemo() {
  return (
    <GaugeCard
      label="P95 latency"
      value={144}
      min={0}
      max={200}
      unit="ms"
      rows={[{ label: "Budget", value: "200ms" }]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Header text and the gauge's accessible name |
| `value` | `number` | — | Raw value between `min` and `max` (clamped) |
| `min` / `max` | `number` | `0` / `100` | Range the arc percentage is computed from |
| `unit` | `string` | — | Unit appended to the header value |
| `rows` | `{ label, value }[]` | — | Meta rows under the arc |
| `footer` | `ReactNode` | — | Extra content under the rows |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and width |

## Accessibility

- The inner `Gauge` carries `role="meter"` with `aria-valuenow` (percentage), `aria-valuemin=0`, `aria-valuemax=100`, and the card label.
- The raw value and every meta row are text; state is never conveyed by the arc alone.

## Motion

- The arc tweens `stroke-dashoffset` with the smooth ease; `prefers-reduced-motion` collapses it via the token layer.

- Rows and footer are static; the arc grows on mount and the readout rolls when the value changes (see `gauge`). Reduced motion settles instantly.

## When to use

- Utilization and latency tiles where both the raw reading and the share of budget matter.

## When not to use

- For a bare arc without card chrome — use `Gauge` directly.
