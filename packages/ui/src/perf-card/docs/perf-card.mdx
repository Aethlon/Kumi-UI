# Perf Card

Web-vitals style score card: an overall score (mean of the metrics) with a Good / Needs work / Poor grade, plus one bar per metric tinted by its own score — emerald at 90+, amber at 50–89, rose below 50.

## Installation

```bash
npx shadcn@latest add @kumi/perf-card
```

## Usage

```tsx
import { PerfCard } from "@kumi/ui/perf-card"

export function VitalsDemo() {
  return (
    <PerfCard
      url="kumi.dev/docs"
      measuredAt="08:42"
      metrics={[
        { id: "lcp", label: "Largest Contentful Paint", score: 92, value: "1.9 s" },
        { id: "cls", label: "Cumulative Layout Shift", score: 96, value: "0.02" },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `metrics` | `PerfCardMetric[]` | `[]` | Metrics with `score` (0–100) and optional measured `value` |
| `title` | `string` | `"Performance"` | Card heading |
| `url` | `string` | — | Page label under the title, in dotmatrix |
| `measuredAt` | `string` | — | Measurement timestamp label |
| `emptyLabel` | `string` | `"No metrics measured"` | Empty-state copy |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and padding |

## Accessibility

- Every bar is a labelled `Progress` (`"<label> score <n>"`, overall `"<title> overall score <n> of 100, <grade>"`); grades are words, not colour alone.

## Motion

- Bars grow from zero once on mount and the metric list staggers in (`s02-list-in`, ≤300ms total); fills then tween with value changes (300–500ms, `--ease-smooth`), and the overall score and grade pop when they change. Under `prefers-reduced-motion` every bar renders at its final width instantly.

## When to use

- Lighthouse-style summaries, vitals dashboards, CI perf gates.

## When not to use

- Raw benchmark numbers — use `BenchmarkCard` / `BenchmarkTable`; budget limits — use `PerfBudget`.
