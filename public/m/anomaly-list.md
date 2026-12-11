# Anomaly List

A **list** of anomalies as dense rows: tone dot, title, observed-vs-expected subline, signed deviation, and time. Use it to scan a queue of divergences; open one in [`anomaly-card`](#/docs/anomaly-card) for the banner, stats grid, and sparkline.

## Installation

```bash
npx shadcn@latest add @kumi/anomaly-list
```

## Usage

```tsx
import { AnomalyList } from "@kumi/ui/anomaly-list"

export function Example() {
  return (
    <AnomalyList
      items={[
        {
          id: "a1",
          title: "Checkout latency above baseline",
          metric: "ms p95",
          observed: "486 ms",
          expected: "352 ms",
          deviationPercent: 38.2,
          tone: "warning",
          time: "08:42",
        },
      ]}
      onSelect={(item) => {}}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `AnomalyListItem[]` | — | `{ id, title, metric?, observed?, expected?, deviationPercent?, tone?, time? }`. |
| `selectedId` | string | — | Id of the highlighted row (`aria-current`). |
| `onSelect` | (item) => void | — | Fired when a row is activated. |
| `emptyLabel` | string | `"No anomalies detected."` | Shown when `items` is empty. |
| `ariaLabel` | string | `"Anomalies"` | Accessible name for the `<ul>`. |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface treatment. |

The timestamp hides below 480px so deviation and title always fit at mobile widths.

## Accessibility

- Rows are native buttons with visible inset focus rings and `aria-current` on selection.
- Deviation is signed text in the tone colour; the dot is decorative.

## Motion

- Background transitions only (`--ease-snappy`), reduced-motion safe. Rows are at least 44px tall, press with `active:scale-[0.99]`, stagger in on mount, and carry a screen-reader tone word so the dot colour is never the only signal.

## When to use

- Anomaly queues beside a detail card, alert sidebars, run summaries.

## When not to use

- Presenting one anomaly with full context — use `anomaly-card`.
- Healthy metrics without deviations — use `signal-list`.
