# Benchmark Card

One metric versus its baseline: a big dotmatrix value, a delta badge (emerald when the run improved on baseline, rose when it regressed), and a bar scaled to the baseline. Set `lowerIsBetter={false}` for throughput-style metrics where up is good.

## Installation

```bash
npx shadcn@latest add @kumi/benchmark-card
```

## Usage

```tsx
import { BenchmarkCard } from "@kumi/ui/benchmark-card"

export function RenderDemo() {
  return (
    <BenchmarkCard label="Render time" value={12.4} baseline={18} unit="ms" />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Benchmark"` | Metric name |
| `value` | `number` | — | Current measured value |
| `baseline` | `number` | — | Comparison baseline (bar scale and delta) |
| `unit` | `string` | — | Suffix after value and baseline |
| `lowerIsBetter` | `boolean` | `true` | Latency-style metrics; `false` for throughput |
| `formatValue` | `(value: number) => string` | 1-decimal | Value formatter |
| `description` | `string` | — | Note under the baseline line |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and padding |

## Accessibility

- The bar is a labelled `Progress` (`"<label> is <n> percent better/worse than baseline"`), and the verdict is spelled out (`FASTER` / `SLOWER` / `ON BASELINE`), never colour alone.

## Motion & touch

- The relative bar tweens `width` 500ms `--ease-smooth`; the value and delta badge fade (`s02-overlay-in`) when the trend changes, with emerald/rose beside the printed FASTER/SLOWER words.
- The card fits 390px with no horizontal overflow and has no hover-only affordance.
- The example autoplays a calm 2.6s cycle of run values across the baseline, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Motion

- Bar fill eases with the snappy token and is static under `prefers-reduced-motion`.

## When to use

- CI benchmark headlines, regression checks, before/after cards.

## When not to use

- Several runs side by side — use `BenchmarkTable`; web-vitals scores — use `PerfCard`.
