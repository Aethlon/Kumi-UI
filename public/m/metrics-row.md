# Metrics Row

Metric rows stacked with hairline dividers: label and detail on the left, status, delta and a dotmatrix value on the right.

## Installation

```bash
npx shadcn@latest add @kumi/metrics-row
```

## Usage

```tsx
import { MetricsRow } from "@kumi/ui/metrics-row"

return (
  <MetricsRow
    metrics={[
      { id: "latency", label: "p95 latency", value: 184, unit: "ms", status: "pass", detail: "Budget 250 ms" },
      { id: "queue", label: "Queue depth", value: 128, status: "warn" },
    ]}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `metrics` | `MetricsRowItem[]` | `[]` | Rows: `id`, `label`, `value`, `unit?`, `decimals?`, `delta?`, `status?`, `detail?`. |
| `emptyLabel` | `string` | `"No metrics yet."` | Empty-state copy. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

Native `ul` props are forwarded to the root element.

## Accessibility

- Status is a dot **plus** a printed word (`Pass` / `Warn` / `Fail` / `Idle`); deltas print signed numbers.
- Rows are a plain list — they read in DOM order.

## Motion

- Static; transitions ease with `--ease-snappy` and collapse under reduced motion.

## When to use

- Label/value summaries inside a card or sidebar panel.

## When not to use

- An across-the-top summary band — use `metric-strip` for that.
