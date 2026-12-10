# Metric Delta

A compact metric block: muted label, large dotmatrix value and a signed
delta pill composed from `Badge`. Tone follows meaning — gains are emerald,
losses rose — unless `invertPolarity` marks a decrease as good news (churn,
latency, errors).

## Installation

```bash
npx shadcn@latest add @kumi/metric-delta
```

## Usage

```tsx
import { MetricDelta } from "@kumi/ui/metric-delta"

<MetricDelta
  label="Active users"
  value="48,210"
  delta={12.4}
  caption="vs previous 30 days"
/>
```

## API

- `label` — metric name. `value` — pre-formatted headline figure.
- `delta` — signed change; formatted as `+12.4%` by default.
- `deltaText` — custom pill text, wins over the formatted delta.
- `unit` (default `"%"`), `deltaPrecision` (default 1) — numeric formatting.
- `invertPolarity` — treat decreases as positive.
- `caption` — small context line (hidden by the `compact` variant).
- `variant` — `default` | `compact`. `size` — `sm` | `md` | `lg`.

## Accessibility

- The pill carries a screen-reader direction word ("increased +12.4%") beside a decorative phosphor arrow (weight `light`), so direction is never arrow- or colour-only. Values render in dotmatrix with tabular figures.

## Motion

- Static by design; value swaps are instant, which is also the reduced-motion behaviour.

## When to use

- Dashboard headers, table summary rows, anywhere a bare metric needs its trend.

## When not to use

- A full KPI card with context — use `kpi-delta`. Dense definition-list rows — use `stat-delta`.
