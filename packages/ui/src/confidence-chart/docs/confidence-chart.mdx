# Confidence chart

A band between lower and upper bounds with the mean line through it. Hovering a point reads MEAN, interval and WIDTH as numbers — uncertainty is never shading alone. The header calls out the widest interval.

## Installation

```bash
npx shadcn@latest add @kumi/confidence-chart
```

## Usage

```tsx
import { ConfidenceChart } from "@kumi/ui/confidence-chart"

<ConfidenceChart
  unit="score"
  data={[{ label: "Run 1", mean: 0.81, lower: 0.76, upper: 0.86 }]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `ConfidencePoint[]` | — | label, mean, lower, upper per point |
| `title` / `unit` | string | `Confidence` / — | Heading and value unit |
| `emptyLabel` | string | `No data to plot yet.` | Empty state copy |

## Accessibility

- `role="img"` summary counts points and names the widest band; points are focusable with mean and interval in their labels.
- Legend pairs the mean line and the band with words.
- Scrolls horizontally at 390px; transitions collapse under `prefers-reduced-motion`.

## When to use

- Estimates with intervals: scores, forecasts per period, measurement series.

## When not to use

- Observed-then-projected series — use Forecast chart.
- Single threshold checks — use Signal chart.

## Interaction

- State changes are tweened (150–300ms, `--ease-snappy` / `--ease-smooth`); reveals are staged and reads use printed words beside every colored indicator, never color alone.
- Bars, meters and progress fills transition their width; lists stagger once on mount (≤300ms total) and the final state always renders under `prefers-reduced-motion`.
- Interactive targets are at least 44px on touch screens, every hover state has a focus/active equivalent, and nothing overflows horizontally at 390px.
- The example is a living preview: a deterministic ~2.6s autoplay loop that pauses on hover/focus, hands over permanently on the first interaction, cleans up its timers on unmount, and stays static (user-driven) under `prefers-reduced-motion: reduce`.
