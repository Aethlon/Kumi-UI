# Counter Card

Animated metric card with a label, an eased `CountUp` value, and an optional delta pill (composes `CountUp` and `Badge`).

## Installation

```bash
npx shadcn@latest add @kumi/counter-card
```

## Usage

```tsx
import { CounterCard } from "@kumi/ui/counter-card"

export function CounterCardDemo() {
  return <CounterCard label="Active runs" value={1284} delta={28.4} deltaLabel="vs. last week" />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Metric name above the value |
| `value` | `number` | — | Value tweened in via `CountUp` |
| `delta` | `number` | — | Percentage change; renders `+14.2%` / `-3%` in the pill |
| `deltaLabel` | `string` | — | Caption under the value |
| `prefix` / `suffix` | `string` | — | Shown around the animated value |
| `decimals` | `number` | `0` | Decimal places |
| `duration` | `number` | `0.9` | Count-up seconds |
| `invertTrend` | `boolean` | `false` | Treat a falling delta as good |
| `icon` / `footer` | `ReactNode` | — | Leading glyph and footer slot |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and padding |

## Accessibility

- The label, value, and delta are plain text, so the whole metric reads in order.
- Delta direction has an icon plus a signed number; never color alone.
- `prefers-reduced-motion` collapses the count-up to the final value.

## When to use

- KPI tiles on dashboards: throughput, latency, error budget.

## When not to use

- For a bare number without a name — use `CountUp` directly.

## Interaction

- The value counts to its target with CountUp, so a changed value reads as a delta. The delta pill tweens its tone (emerald good / rose bad / muted flat, also exposed as `data-delta-tone`) beside the printed signed percentage and trend icon.
