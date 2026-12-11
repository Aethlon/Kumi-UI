# KPI Delta

A bordered KPI card: label with an optional header accessory, a large
dotmatrix value, a polarity-aware delta pill (`Badge` + phosphor arrow) with
caption, and an optional mini bar trend whose last bar takes the delta tone.

## Installation

```bash
npx shadcn@latest add @kumi/kpi-delta
```

## Usage

```tsx
import { KpiDelta } from "@kumi/ui/kpi-delta"

<KpiDelta
  label="Monthly revenue"
  value="$1.24M"
  delta={8.6}
  caption="vs last quarter"
  trend={[62, 71, 68, 84, 96, 110, 124]}
/>
```

## API

- `label`, `value` — as in `metric-delta`.
- `delta` / `deltaText` / `unit` / `deltaPrecision` / `invertPolarity` — same delta semantics as `metric-delta`.
- `caption` — context beside the pill, e.g. "vs last quarter".
- `headerAccessory` — trailing glyph in the header row.
- `trend` — optional `number[]` rendered as mini bars; the last bar uses the positive/negative/neutral tone.
- `variant` — `default` (card) | `quiet` (borderless). `size` — `sm` | `md` | `lg`.

## Accessibility

- The card is a labelled group ("Monthly revenue: $1.24M"); the pill announces direction in words, and the trend carries an `img` summary with its period count and last value. Figures use dotmatrix tabular type.

## Motion

- Trend bar heights ease with snappy tweens when data changes; reduced motion makes them instant. On mount the bars grow in once with a capped stagger (20ms per bar, max 160ms) and then keep the same tween for later data changes.
- When `value` or the delta changes, the headline figure and pill restage with `s02-pop-in` (instant under reduced motion); tone always pairs with the printed direction word inside the pill.
- The example cycles revenue/latency/error scenarios every 2.6s, pauses on hover/focus, and hands over permanently on first interaction.

## When to use

- KPI grids on dashboards where each metric needs value, change and a hint of shape.

## When not to use

- Inline table cells (use `metric-delta` / `stat-delta`) or when the trend needs axes (use a chart).
