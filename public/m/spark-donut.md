# Spark Donut

A miniature donut of proportional segments with the total in the centre.
Hovering, focusing or selecting a segment dims the rest and swaps the
centre readout to that segment's value and share. An optional legend
mirrors the arcs as buttons.

## Installation

```bash
npx shadcn@latest add @kumi/spark-donut
```

## Usage

```tsx
import { SparkDonut } from "@kumi/ui/spark-donut"

<SparkDonut
  segments={[
    { label: "Passed", value: 842, tone: "emerald" },
    { label: "Flaky", value: 37, tone: "amber" },
    { label: "Failed", value: 21, tone: "rose" },
  ]}
  showLegend
/>
```

## API

- `segments` — `SparkDonutSegment[]`: `{ id?, label, value, tone? }`. Untoned segments cycle sky → emerald → violet → amber → rose.
- `formatValue(value)` — formats centre and aria values.
- `totalLabel` — centre caption when nothing is active (default "Total").
- `showLegend` — renders percentage legend buttons beside the donut.
- `variant` — `default` | `quiet`. `size` — `sm` (size-16) | `md` (size-24) | `lg` (size-32).

## Accessibility

- Segments are focusable with "Label: value, NN%" labels; the SVG `aria-label` summarizes every share, and the centre readout restates the active segment in text. Legend buttons expose `aria-pressed`.

## Motion

- Arc emphasis is an eased stroke-width/opacity tween; reduced motion collapses it to an instant swap.

## When to use

- Share-of-whole at a glance: pass rates, traffic mix, budget splits.

## When not to use

- Comparing similar slices precisely — use bars; more than ~6 segments — use a stacked bar or table.
