# Worker Pool

Light metric card for busy workers over one window — a stepped area chart of busy count per period against a dashed pool-size ceiling, with rose plateau runs where the pool was completely full.

## When to use

- Use it to show recent utilisation of a fixed-size worker pool (agents, runners, threads) in a run or service card, where hitting capacity matters more than the average.
- Do not use it for a single capacity gauge (use a stat or Progress), or for multi-pool summaries (use one card per pool or Batch Progress).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/worker-pool
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

```tsx
import { WorkerPool } from "@kumi/ui/worker-pool"

export function PoolCard() {
  return (
    <WorkerPool
      busy={3}
      total={8}
      series={[2, 4, 8, 8, 5, 8, 8, 8, 3, 3]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Workers busy"` | Header label. |
| `busy` | `number` | `—` | Current busy workers (headline numerator). Independent of `series`; clamped to `total` for display. |
| `total` | `number` | `—` | Pool size — the dashed ceiling and headline denominator. |
| `series` | `number[]` | `—` | Busy workers per period, oldest first. Empty renders nothing. Values clamp to `0..total`. |
| `fullPeriods` | `number` | derived | Periods at `total` for the caption. When omitted, counts periods in `series` equal to `total`. |
| `windowMinutes` | `number` | `60` | Window the series spans; drives the axis (`"60m ago"` / `"now"`) and tooltip ages. |
| `formatValue` | `(n: number) => string` | locale string | Formats counts in the headline, tooltip and aria-label. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet (no border/background) for embedding in a surface. |
| `size` | `"sm" \| "md"` | `"md"` | Density of the card and chart height. |
| className | string | — | Merged after the component classes |

## Variants

- `variant="quiet"` drops the card chrome so the metric can sit inside another surface.
- `size` adjusts density only; the chart semantics are identical at every size.
- The stepped line is foreground grey over a faint filled area. A dashed ceiling marks `total` across the plot, and every maximal run at `total` is overdrawn in rose with small square markers at its plateau corners — the caption restates the full-period count in text, so state is never carried by colour alone.

## Accessibility

- The chart exposes `role="img"` with an `aria-label` summarising the label, current busy/total, the full-period caption and the window (`"Workers busy: 3 of 8 busy, pool full in 5 periods, 10 periods over 60m"`).
- Hovering, pressing, or focusing the plot scrubs a crosshair with a tooltip (`"5 of 8 busy · 12m ago"`). The plot is keyboard-focusable: `ArrowLeft`/`ArrowRight` step one period, `Home`/`End` jump to the oldest/newest period. Tooltip ages derive from `windowMinutes`.
- The mount draw-in (step line and plateau runs sweep in via dash offset) collapses under `prefers-reduced-motion` (`motion-reduce:transition-none`); the correct end state renders immediately.
- Axis captions use `font-dotmatrix` with tabular figures; all other text stays `font-normal`.

## Do / Don't

- Do keep `busy`, `total` and `series` in the same units — the headline is independent of the series tail by design, so pass a live busy count when you have one (the example's "New sample" bumps it to the series' last value).
- Do restate capacity in text (the caption does) — never convey "pool full" by colour alone.
- Don't animate `series` with timers inside the component; drive it from your own pool state (see the example's "New sample" button).
