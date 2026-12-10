# Trend Card

A single metric's **direction of travel**: a direction glyph (up / down / flat), current value, signed delta over the period, and a sparkline. It answers "which way is it moving?" — contrast [`signal-card`](#/docs/signal-card), which foregrounds current health status, and [`trend-panel`](#/docs/trend-panel) for many trends in a sortable table.

## Installation

```bash
npx shadcn@latest add @kumi/trend-card
```

## Usage

```tsx
import { TrendCard } from "@kumi/ui/trend-card"

export function Example() {
  return (
    <TrendCard
      label="Active trials"
      value="1,284"
      unit="accounts"
      direction="up"
      deltaPercent={12.4}
      deltaLabel="vs last week"
      period="7D"
      data={[900, 1010, 1140, 1240, 1284]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | — | Metric name (required). |
| `value` / `unit` | string \| number / string | — | Current value and muted unit suffix. |
| `direction` | `"up" \| "down" \| "flat"` | derived | Glyph and `data-direction`; derived from `deltaPercent` when omitted. |
| `deltaPercent` | number | — | Signed change; rendered with sign and trend icon. |
| `deltaLabel` | string | — | Comparison text, e.g. `"vs last week"`. |
| `invert` | boolean | false | Set when down is good; flips delta/glyph polarity colour. |
| `period` | string | — | Dotmatrix chip, e.g. `"7D"`. |
| `data` | number[] | — | Sparkline series (needs 2+ points). |
| `variant` / `density` | see variants | `default` / `comfortable` | Surface and spacing. |

## Accessibility

- Direction is announced as text ("Trending up", screen-reader-only) in addition to the glyph.
- Delta is signed text with an icon; polarity colour never stands alone.
- The sparkline is labelled and reduced-motion safe.

## Motion

- Sparkline draw-in is an eased tween collapsed under `prefers-reduced-motion`.

## When to use

- KPI tiles where period-over-period movement is the story.

## When not to use

- Current health/status framing — use `signal-card`.
- Many metrics to compare — use `trend-panel`.
