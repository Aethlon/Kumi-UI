# Trend Panel

A **panel** holding many trends in a table-like layout: metric, value, signed delta, and a sparkline per row, with sort chips (largest rise / largest fall / A–Z) and selectable rows. Contrast [`trend-card`](#/docs/trend-card) for a single metric's tile.

## Installation

```bash
npx shadcn@latest add @kumi/trend-panel
```

## Usage

```tsx
import { TrendPanel } from "@kumi/ui/trend-panel"

export function Example() {
  return (
    <TrendPanel
      title="Trends"
      trends={[
        { id: "t1", label: "Active trials", value: "1,284", direction: "up", deltaPercent: 12.4 },
        { id: "t2", label: "Churn", value: "2.1", direction: "down", deltaPercent: -4.2, invert: true },
      ]}
      onSelect={(item) => {}}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | string | `"Trends"` / — | Panel heading and subline. |
| `trends` | `TrendPanelItem[]` | — | `{ id, label, value, unit?, direction, deltaPercent, invert?, data? }`. |
| `sort` / `defaultSort` | `"delta-desc" \| "delta-asc" \| "label"` | `"delta-desc"` | Controlled or initial sort. |
| `onSortChange` | (sort) => void | — | Fired on chip clicks. |
| `selectedId` / `onSelect` | string / (item) => void | — | Row selection state. |
| `emptyLabel` | string | `"No trends to show."` | Shown when `trends` is empty. |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface treatment. |

## Accessibility

- Real `<table>` semantics with scoped headers; the Delta header carries `aria-sort`.
- Sort chips are `aria-pressed` toggle buttons; row labels are buttons with `aria-current` on selection.
- Delta polarity (`invert`) is icon + signed text + colour.

## Motion

- Row-hover colour transitions only (`--ease-snappy`), reduced-motion safe; sparklines collapse under reduced motion.

## Responsive

- The table scrolls horizontally inside its bordered well below ~26rem, so it stays usable at 390px without crushing columns.

## When to use

- Comparing movement across many metrics: weekly reviews, ops digests.

## When not to use

- One metric — use `trend-card`. Current-value monitoring without deltas — use `signal-list`.
