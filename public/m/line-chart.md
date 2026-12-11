# Line Chart

Trends over an ordered axis. Hand-rolled SVG — no chart library.

## Installation

```bash
npx shadcn@latest add @kumi/line-chart
```

## Usage

```tsx
import { LineChart } from "@kumi/ui/line-chart"

export default function Demo() {
  return (
    <LineChart
      title="Runs by month"
      data={[
        { label: "Jan", value: 12 },
        { label: "Feb", value: 19 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ label: string; value: number; color?: string }[]` | — | Ordered points |
| `title` | `string` | — | Header text; also seeds the accessible name |
| `ariaLabel` | `string` | derived from title | Overrides the SVG `role="img"` label |
| `showLegend` | `boolean` | `true` | Legend row of per-point buttons |
| `formatValue` | `(value: number) => string` | locale number | Formats axis and readout numbers |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface or bare plot |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Container padding scale |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- The SVG carries `role="img"` and an `aria-label` summarising the chart.
- Every point is focusable; hover and focus show a guide line, enlarge the point and update the dotmatrix readout. Focus rings are never removed.
- A visually hidden list repeats every label and value.
- Motion respects `prefers-reduced-motion`.

## Motion

- The line draws once on mount (300ms `stroke-dashoffset` tween, `--ease-smooth`); the full path is the instant end state under reduced motion and data is never gated behind the animation.
- Points highlight on hover **and** focus with an eased opacity/radius tween, and the printed readout restages with `s02-pop-in` as the highlighted point changes.
- Legend buttons are 44px touch targets with hover/focus tints, an `aria-pressed` selected state and a `0.98` press.
- The example alternates monthly/weekly datasets every 2.6s, pauses on hover/focus, and hands over permanently on first interaction.

## Do / Don't

- Do order points along the axis — the line connects them in array order.
- Do thin the legend for dense series (`showLegend={false}`).
- Don't use for unordered categories — use `bar-chart`.
