# Benchmark Table

Several benchmark runs in one semantic table: run label and commit, one dotmatrix column per metric, a status badge per run, and an optional highlighted baseline row. The table scrolls horizontally inside its hairline frame on narrow screens.

## Installation

```bash
npx shadcn@latest add @kumi/benchmark-table
```

## Usage

```tsx
import { BenchmarkTable } from "@kumi/ui/benchmark-table"

export function RunsDemo() {
  return (
    <BenchmarkTable
      baselineRunId="baseline"
      runs={[
        {
          id: "baseline",
          label: "main",
          commit: "a1b2c3d",
          metrics: { render: 18.0, bundle: 214 },
        },
      ]}
      metricLabels={{ render: "Render ms", bundle: "Bundle KB" }}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `runs` | `BenchmarkTableRun[]` | `[]` | Runs with `metrics` records and optional `commit` / `status` |
| `metrics` | `string[]` | first run's keys | Metric keys rendered as columns |
| `metricLabels` | `Record<string, string>` | key as-is | Column headings per metric key |
| `baselineRunId` | `string` | — | Run highlighted with a BASELINE badge |
| `formatValue` | `(value: number) => string` | 1-decimal | Cell formatter; missing metrics show `—` |
| `title` | `string` | `"Benchmark runs"` | Card heading (also the table `aria-label`) |
| `emptyLabel` | `string` | `"No benchmark runs"` | Empty-state copy |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and padding |

## Accessibility

- Real `<table>` with `<th scope="col">` headers and `<th scope="row">` run names; status is a text badge, not colour alone.
- The scroll wrapper keeps the table usable at 390px without page overflow.

## Motion & touch

- The table stages in once with `s02-overlay-in`; per-run status badges fade when a status changes, printing Passed/Failed/Running beside their tone.
- At 390px the table scrolls inside its own `overflow-x-auto` container (`overscroll-contain`) instead of overflowing the page.
- The example autoplays a calm 2.6s sort cycle by render time, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Motion

- No decorative animation; only token hover/state transitions.

## When to use

- CI run comparisons, PR benchmark checks, nightly history.

## When not to use

- A single metric headline — use `BenchmarkCard`.
