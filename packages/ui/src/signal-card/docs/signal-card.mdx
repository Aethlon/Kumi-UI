# Signal Card

A single metric **card**: label, current value, a polarity-aware delta, a health status badge, and a sparkline of recent readings. It answers "how is this metric right now?" — contrast [`trend-card`](#/docs/trend-card), which answers "which way is it moving over the period?", and [`signal-list`](#/docs/signal-list) for many signals as rows.

## Installation

```bash
npx shadcn@latest add @kumi/signal-card
```

## Usage

```tsx
import { SignalCard } from "@kumi/ui/signal-card"

export function Example() {
  return (
    <SignalCard
      label="Checkout latency"
      value="184"
      unit="ms p95"
      delta={-8.2}
      invertDelta
      status="healthy"
      data={[240, 228, 221, 210, 198, 184]}
      time="08:42"
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | — | Metric name (required). |
| `value` | string \| number | — | Current value; the card never reformats it. |
| `unit` | string | — | Muted unit suffix, e.g. `"ms p95"`. |
| `delta` | number | — | Signed change; rendered with trend icon and sign. |
| `deltaSuffix` | string | `"%"` | Suffix after the delta number. |
| `invertDelta` | boolean | false | Set when down is good (latency, errors). |
| `status` | `"healthy" \| "warning" \| "critical" \| "neutral"` | `"neutral"` | Badge with coloured dot + text label. |
| `data` | number[] | — | Sparkline series (needs 2+ points). |
| `time` | string | — | Dotmatrix timestamp. |
| `variant` / `density` | see variants | `default` / `comfortable` | Surface and spacing. |

## Accessibility

- Status is dot + text; delta polarity is icon + sign + colour, never colour alone.
- The sparkline carries an accessible label (`"<label> trend"`) and honours reduced motion via the shared `Sparkline`.

## Motion

- Sparkline draw-in is an eased tween collapsed under `prefers-reduced-motion`; value and delta cross-fade when they change, and status colours tween.

## When to use

- KPI tiles and health dashboards where current state matters most.

## When not to use

- Period-over-period storytelling — use `trend-card`.
- A deviation from expectation — use `anomaly-card`.
