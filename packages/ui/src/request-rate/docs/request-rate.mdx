# Request Rate

A light metric card for a requests-per-period rate: headline number, comparison caption and a dense bar histogram with a crosshair and inverted tooltip.

## When to use

- Use it for one headline rate over a trailing window (requests per minute over the last hour) with a comparison against the previous average.
- Do not use it for detailed time-series analysis, multiple series, or axes with units beyond elapsed minutes (build a chart for those).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/request-rate
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

```tsx
import { RequestRate } from "@kumi/ui/request-rate"

export function RequestsCard() {
  return (
    <RequestRate
      value={1013}
      unit="per minute"
      delta={{ text: "21% vs last hour average", direction: "down" }}
      points={[/* per-minute counts, oldest first */]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Requests"` | Top-left metric label. |
| `value` | `number` | `—` | Headline number. |
| `unit` | `string` | `—` | Smaller muted unit beside the headline, e.g. `"per minute"`. |
| `delta` | `{ text: string; direction?: "up" \| "down" }` | `—` | Comparison caption under the headline; `direction` picks the arrow. |
| `points` | `number[]` | `—` | Per-period counts for the bars, oldest first. |
| `windowMinutes` | `number` | `60` | Minutes covered by `points`; drives the axis labels and tooltip relative times. |
| `rangeLabel` | `string` | `"last hour"` | Top-right muted range label. |
| `formatValue` | `(n: number) => string` | `Intl.NumberFormat("en-US")` | Formatting for the headline, tooltip and live readout. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet (no border/background) for embedding in a surface. |
| `size` | `"sm" \| "md"` | `"md"` | Density of the card and chart height. |
| className | string | — | Merged after the component classes |

## Variants

- `variant="quiet"` drops the card chrome so the metric can sit inside another surface.
- `size="sm"` tightens the spacing and shortens the histogram; the headline, tooltip and keyboard behaviour are identical at every size.

## Behaviour

- Hovering (or pointing at) the chart moves a thin crosshair to the nearest bar and shows an inverted tooltip chip above it: the formatted count plus requests, and the relative time within the window (`"12m ago"`, or `"now"` for the last point). The chip is clamped inside the card at both edges.
- Moving the pointer off the chart (or blurring it) clears the crosshair and tooltip.
- Bars grow in on mount with a short left-to-right stagger; the correct end state renders immediately under reduced motion.

## Accessibility

- The chart is focusable (`tabIndex={0}`) with `role="img"` and an `aria-label` summarising the label, headline, unit, delta and period count.
- `ArrowRight` / `ArrowLeft` move the crosshair one bar at a time (clamped at both ends; from no selection they start at the first / last bar). `Escape` clears it.
- A screen-reader-only `aria-live="polite"` readout announces the hovered point (count and relative time) as it changes.
- The bars, crosshair and tooltip are decorative (`aria-hidden`); the summary and live readout carry the meaning in text.
- Entrance motion collapses under `prefers-reduced-motion` (`motion-reduce:transition-none`).
- All text stays `font-normal`; the headline uses tabular figures so digits do not shift width.

## Do / Don't

- Do keep `points` ordered oldest first and honest — bar heights are proportional to the values.
- Do give `windowMinutes` that matches the real period the points cover, so axis labels and relative times stay truthful.
- Don't convey the delta direction by colour alone — the arrow and caption text restate it.
- Don't stuff more than one series into `points`; use a full chart component for multi-series data.
