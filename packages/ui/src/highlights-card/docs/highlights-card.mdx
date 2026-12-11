# Highlights card

A matte card of headline highlight stats, each with an optional delta badge and sparkline trend.

## Installation

```bash
npx shadcn@latest add @kumi/highlights-card
```

## Usage

```tsx
import { HighlightsCard } from "@kumi/ui/highlights-card"

return (
  <HighlightsCard
    heading="Highlights"
    description="Week 42 · current"
    stats={[
      { id: "conv", label: "Conversion", value: 4.8, unit: "%", delta: "+0.6%", deltaDirection: "up", spark: [3.9, 4.4, 4.8] },
      { id: "arr", label: "New ARR", value: 128400, unit: "USD" },
    ]}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stats` | `HighlightStat[]` | — | Stats in display order. |
| `heading` | `string` | `"Highlights"` | Panel heading. |
| `description` | `string` | — | Supporting line under the heading. |
| `emptyMessage` | `string` | `"No highlights to show."` | Shown when `stats` is empty. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding scale. |

`HighlightStat` is `{ id, label, value, unit?, delta?, deltaDirection?, spark? }`.

## Accessibility

- Every value is text; the sparkline is `role="img"` with a label naming the metric and trend.
- Deltas print their signed text and trend icon — meaning never rides on colour alone.

## Motion

- Content transitions ease with `--ease-snappy`; the sparkline draw honours reduced motion via `Sparkline`.

## Motion & touch

- Stats re-stage with `s02-list-in` (≤300ms) whenever the stat set changes (the grid re-keys on id+value); the sparkline draw honours reduced motion via `Sparkline`.
- Delta direction is printed (signed delta plus an sr-only "Trend up/down/flat"), never glyph or colour alone; the amber sparkle tile is decorative and `aria-hidden`.
- The example autoplays a calm 2.6s cycle between this week and last week, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## When to use

- A small set of headline numbers at the top of an intelligence surface.

## When not to use

- Oversized single KPIs — use `callout-stats` or `big-number`.
