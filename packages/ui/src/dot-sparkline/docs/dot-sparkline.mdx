# Dot Sparkline

A dotted-matrix sparkline where each data point is a column of stacked dots — height is proportional to the value, the last point glows neon, and min / avg / max captions sit under the axis.

## When to use

- Use it to show a compact trend (requests, throughput, latency samples) in a card, row, or dashboard cell without a full chart.
- Do not use it when the reader needs exact per-point values, axes, or tooltips (use a chart with labelled points), or for progress toward a total (use Batch Progress).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/dot-sparkline
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

```tsx
import { DotSparkline } from "@kumi/ui/dot-sparkline"

export function RequestsCard() {
  return (
    <DotSparkline
      data={[12, 18, 15, 22, 19, 26, 24, 31]}
      label="Requests per minute"
      rows={6}
    />
  )
}
```

## API

| Prop | Type | Default | Description | |
| --- | --- | --- | --- | --- |
| `data` | `number[]` | `—` | Values to plot, one dotted column per value. Empty renders nothing. Non-finite values are plotted as 0. | |
| `label` | `string` | `—` | Title shown above the chart and included in the accessible summary. | |
| `rows` | `number` | `5` | Maximum number of dot rows in each column; clamped to at least 1. | |
| `tone` | `"brand" \| "emerald" \| "sky" \| "rose"` | `"brand"` | Fill tone for every column except the last. | |
| `showStats` | `boolean` | `true` | Show min / avg / max captions in dotmatrix under the axis. | |
| `formatValue` | `(value: number) => string` | `—` | Formats values for the stats captions and accessible summary. Defaults to integers as-is and other values to one decimal. | |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet (no border/background) for embedding in a surface. | |
| `size` | `"sm" \| "md"` | `"md"` | Density of the card and the horizontal gap between columns. | |
| className | string | — | Merged after the component classes | |

## Variants

- `variant="quiet"` drops the card chrome so the chart can sit inside another surface.
- `size` adjusts density and column gap only; heights and stats are identical at every size.
- Fill tones read like a neon instrument: ordinary filled dots take the chosen tone at 80% opacity, unfilled cells stay as a faint `bg-foreground/10` track, and the last column always fills in neon brand violet with a glow and a breathing pulse, marking the latest point.

## Accessibility

- The chart exposes `role="img"` with an `aria-label` summarising the label (when given) plus min, avg, and max, e.g. `"Requests per minute: min 12, avg 20.9, max 31"`.
- The dots and columns are decorative (`aria-hidden`); the summary and the visible stats captions carry the meaning in text.
- Columns fade in with a capped stagger and the last-column breathe collapses under `prefers-reduced-motion` (`motion-reduce` / `motion-safe` guards); the correct end state renders immediately.
- Stats use `font-dotmatrix` with tabular figures; all other text stays `font-normal`.

## Do / Don't

- Do pass a `label` when the chart appears without surrounding context — it is the accessible name.
- Do keep `data` honest and ordered; the last value is always highlighted as the latest point.
- Don't use more rows than the values warrant — quantised heights should still read as a trend, not a histogram.
- Don't drive `data` with timers inside the chart; append from your own live state (see the example's Append point button).
