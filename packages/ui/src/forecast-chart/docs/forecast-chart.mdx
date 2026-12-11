# Forecast chart

Solid actuals flowing into a dashed forecast with a translucent uncertainty band and a divider at the junction. Hovering a forecast point reads its lower–upper range in words and numbers.

## Installation

```bash
npx shadcn@latest add @kumi/forecast-chart
```

## Usage

```tsx
import { ForecastChart } from "@kumi/ui/forecast-chart"

<ForecastChart
  actual={[{ label: "Thu", value: 84 }]}
  forecast={[{ label: "Fri", value: 76, lower: 61, upper: 92 }]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actual` | `ForecastActualPoint[]` | — | Observed points (solid line) |
| `forecast` | `ForecastPoint[]` | — | Projected points with lower/upper band bounds |
| `title` / `unit` | string | `Forecast` / — | Heading and value unit |
| `emptyLabel` | string | `No data to plot yet.` | Empty state copy |

## Accessibility

- `role="img"` summary counts actual and forecast points and states the next forecast value.
- Points are focusable; forecast labels include the range, and the readout states ACTUAL or FORECAST in words.
- Legend separates solid, dashed and band with words — never dash style alone.
- Scrolls horizontally at 390px; transitions collapse under `prefers-reduced-motion`.

## Motion & touch

- The plot stages in once on mount with `s02-list-in` on the SVG (≤300ms stagger, never looping); point radius tweens 200ms `--ease-snappy` on hover/focus, and the readout line re-fades with `s02-overlay-in` whenever the active point changes.
- Point hit areas are focusable 32px targets (r=16) with a keyboard path identical to hover — the readout states ACTUAL/FORECAST plus the range in words, so colour/dash is never the only signal.
- The example autoplays a calm 2.6s cycle rolling the window forward, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## When to use

- Projections that must show their uncertainty.

## When not to use

- Pure history — use Signal chart.
- Per-point confidence intervals — use Confidence chart.
