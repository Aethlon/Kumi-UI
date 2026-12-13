# Latency SLO

A latency metric card: a headline p95 against its SLO, with stepped p95 and p50 series over the window, a dashed SLO threshold line, and the p95 segments that breached the SLO drawn in rose.

## When to use

- Use it in a service or run card where the story is "current p95 versus SLO, and when did it breach" — the breach clusters are the point of the chart.
- Do not use it for per-request detail (use Latency Strip), or for long-range trend reporting (use a full chart).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/latency-slo
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

```tsx
import { LatencySlo } from "@kumi/ui/latency-slo"

export function ServiceCard() {
  return (
    <LatencySlo
      value={189}
      sloMs={300}
      p50={84}
      breaches={11}
      seriesP95={[150, 170, 420, 460, 180, 189]}
      seriesP50={[70, 78, 84, 90, 82, 84]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `—` | Headline p95, the big readout. |
| `sloMs` | `number` | `—` | SLO threshold. The dashed line sits at this value; p95 periods above it render in rose. |
| `p50` | `number` | `—` | Headline p50, restated in the caption. |
| `breaches` | `number` | `—` | Periods over the SLO, restated in the caption. |
| `seriesP95` | `number[]` | `—` | p95 per period, oldest first. Drawn as a stepped line in foreground at 70% opacity, with rose overlays where it exceeds `sloMs`. |
| `seriesP50` | `number[]` | `—` | p50 per period, oldest first. Drawn as a stepped line in foreground at 45% opacity. Give it the same length as `seriesP95` so hover indexes align. |
| `label` | `string` | `"Latency, p95"` | Header label (top-left). |
| `unit` | `string` | `"ms"` | Unit suffix for every readout. |
| `periods` | `number` | series length | Total periods in the window, used in the caption and the axis (`"<periods>m ago"` / `"now"`). |
| `formatMs` | `(n: number) => string` | rounded integer | Formats every millisecond value (headline, SLO readouts, caption, tooltip). |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet (no border/background) for embedding in a surface. |
| `size` | `"sm" \| "md"` | `"md"` | Card density and chart height (64px / 80px). |
| className | string | — | Merged after the component classes |

Empty series render the card with the headline, caption and dashed SLO line, but no series paths.

## Variants

- `variant="quiet"` drops the card chrome so the metric can sit inside another surface.
- `size` adjusts density and chart height only; the readouts and semantics are identical at every size.
- The chart y-scale is `max(all series values, sloMs × 1.15)`, so the SLO line always has headroom above it.
- Lines are stepped (horizontal to the next period, then vertical to its value) at 1.5px, drawn in a `0 0 100 40` SVG with `preserveAspectRatio="none"` and `non-scaling-stroke`, so stroke weight stays constant at any card width.

## Accessibility

- The chart exposes `role="img"` with an aria-label summarising the label, p95, p50, SLO and breach count (`"Latency, p95: p95 189ms, p50 84ms, SLO 300ms, over SLO in 11 of 60 periods"`). The header, headline and caption carry the same figures in reading order.
- Hovering the chart shows a crosshair and a tooltip with the p95/p50 at that period and its age (`"6m ago"` — period buckets count back from `periods`); leaving the chart clears it. The tooltip is a hover enhancement only — the summary text carries the meaning without it.
- On mount the series draw in once (900ms `stroke-dashoffset`, `--ease-smooth`, lengths measured with `getTotalLength`); the tooltip and crosshair move on the 150ms `--ease-snappy` tween. All of it collapses under `prefers-reduced-motion` (`motion-reduce:transition-none`) and renders the final state immediately.
- Readouts use `font-dotmatrix` with tabular figures; the label, headline and unit stay `font-normal`.

## Do / Don't

- Do keep `seriesP95` and `seriesP50` the same length and ordered oldest first — the chart reads left to right as time.
- Do pass honest `breaches`/`periods` figures; the caption is the accessible summary when the colour is not available.
- Don't convey a breach by colour alone — the caption and aria-label restate the count in text.
- Don't animate series with timers inside the component; drive it from your own request state (see the example's "New sample" button).
