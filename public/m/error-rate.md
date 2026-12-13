# Error Rate

A sparse error-rate metric card — headline percent, a caption counting periods above threshold, and a chart that stays almost empty except for rose candle spikes where the threshold was breached.

## When to use

- Use it for a service or route error ratio (for example 5xx responses) over a trailing window, where a handful of spikes matter more than the quiet baseline.
- Do not use it for latency distributions (use Latency Strip) or for a continuous series without a breach threshold (use a sparkline or chart card).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/error-rate
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

```tsx
import { ErrorRate } from "@kumi/ui/error-rate"

export function CheckoutErrors() {
  return (
    <ErrorRate
      value={0.04}
      breaches={11}
      points={[0, 0, 0.12, 0, 0, 1.15, 2.05, 2.85, 1.75, 1.35, 0, 0, 0.09, 0, 1.05, 1.85, 2.45, 1.55, 1.25, 1.05, 0, 0]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `—` | Headline percent for the window, e.g. `0.04`. |
| `points` | `number[]` | `—` | Error percent per period, oldest first. Empty renders the card with no bars. |
| `label` | `string` | `"Error rate"` | Top-left metric name. |
| `unit` | `string` | `"%"` | Unit shown after the headline and in the threshold label. |
| `scopeLabel` | `string` | `"5xx"` | Top-right muted scope note. |
| `threshold` | `number` | `1` | Periods at or above this percent render as rose breach spikes; the dashed line marks it. |
| `breaches` | `number` | computed | Periods above threshold in the caption. When omitted, computed from `points` as the count `>= threshold`. |
| `windowMinutes` | `number` | `60` | Window length for the `"<n>m ago"` / `"now"` axis and tooltip offsets. |
| `formatValue` | `(n: number) => string` | 2 decimals trimmed | Headline formatter (`0.04`, `1.5`, `0`). |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet (no border/background) for embedding in a surface. |
| `size` | `"sm" \| "md"` | `"md"` | Density and headline size. |
| className | string | — | Merged after the component classes |

## Variants

- `variant="quiet"` drops the card chrome so the metric can sit inside another surface.
- `size` adjusts density only; the chart, threshold and scrubbing behave identically at every size.
- Bar tones are data-driven, not a prop: rose (`bg-rx-rose`) at/above threshold, a tiny muted tick below it, and invisible for zero periods. Most of the chart therefore stays empty and the spike clusters pop like candles.

## Behaviour

- The dashed threshold line sits at `threshold / max` of the chart height, labelled at the right in dotmatrix type (for example `1%`), and the caption reads `"Above 1% in 11 periods"`.
- Hovering (or pointing at) a period shows a crosshair and an inverted chip: `"2.31% errors · 12m ago"` — always two decimals, with `"now"` for the last period.
- Spike bars grow on mount with a staggered `scaleY` from the baseline; the grow collapses under `prefers-reduced-motion`.

## Accessibility

- The chart exposes `role="img"` with a summary label (`"Error rate: 0.04%, 11 of 60 periods above 1%, peak 2.85%"`), so the breach count and peak are available in text, never colour alone.
- The chart is focusable; `ArrowRight` / `ArrowUp`, `ArrowLeft` / `ArrowDown`, `Home` and `End` scrub periods, and the tooltip is an `aria-live` region.
- Bars are decorative (`aria-hidden`); the count lives in the caption and summary. All text stays `font-normal`; axis and threshold labels use `font-dotmatrix`.
- The mount grow collapses under `prefers-reduced-motion` (`motion-reduce:transition-none`); the correct end state renders immediately.

## Do / Don't

- Do pass `breaches` when your headline window and chart periods are aggregated differently (for example a request-weighted headline over per-minute points) — otherwise the count is derived from `points`.
- Do keep `points` one value per period across the whole window so the axis offsets in the tooltip stay honest.
- Don't convey a breach by colour alone — the caption, threshold line label and summary already restate the count and peak.
