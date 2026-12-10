# Bubble Chart

Scatter with a third variable encoded as bubble area (radius scales with the square root of `size`). Hand-rolled SVG — no chart library.

## Installation

```bash
npx shadcn@latest add @kumi/bubble-chart
```

## Usage

```tsx
import { BubbleChart } from "@kumi/ui/bubble-chart"

export default function Demo() {
  return (
    <BubbleChart
      title="Reach vs cost"
      data={[
        { label: "Alpha", x: 12, y: 30, size: 40 },
        { label: "Beta", x: 28, y: 18, size: 90 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ label: string; x: number; y: number; size: number; color?: string }[]` | — | Bubbles on padded min–max domains |
| `title` | `string` | — | Header text; also seeds the accessible name |
| `ariaLabel` | `string` | derived from title | Overrides the SVG `role="img"` label |
| `showLegend` | `boolean` | `true` | Legend row of per-bubble buttons |
| `formatValue` | `(value: number) => string` | locale number | Formats coordinates, size and the readout |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface or bare plot |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Container padding scale |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- The SVG carries `role="img"` and an `aria-label` summarising the chart.
- Every bubble is focusable; hover and focus highlight the bubble and update the dotmatrix readout with all three values. Focus rings are never removed.
- A visually hidden list repeats every label and both coordinates plus size.
- Motion respects `prefers-reduced-motion`.

## Do / Don't

- Do keep the size range within one order of magnitude — area perception compresses extremes.
- Don't rely on bubble size alone; the legend and readout carry the exact numbers.
