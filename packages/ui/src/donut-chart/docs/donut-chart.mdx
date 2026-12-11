# Donut Chart

Part-to-whole share with the total (or the highlighted segment) in the centre. Hand-rolled SVG — no chart library.

## Installation

```bash
npx shadcn@latest add @kumi/donut-chart
```

## Usage

```tsx
import { DonutChart } from "@kumi/ui/donut-chart"

export default function Demo() {
  return (
    <DonutChart
      title="Run share"
      centerLabel="Runs"
      data={[
        { label: "Search", value: 50 },
        { label: "Draft", value: 30 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ label: string; value: number; color?: string }[]` | — | Segments; values normalised to 100% |
| `title` | `string` | — | Header text; also seeds the accessible name |
| `ariaLabel` | `string` | derived from title | Overrides the SVG `role="img"` label |
| `showLegend` | `boolean` | `true` | Legend row with per-segment percentages |
| `formatValue` | `(value: number) => string` | locale number | Formats values, readout and centre |
| `centerLabel` | `string` | `"Total"` | Caption under the centre value when nothing is highlighted |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface or bare plot |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Container padding scale |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- The SVG carries `role="img"` and an `aria-label` summarising the chart.
- Every segment is focusable; hover and focus thicken the segment, update the centre and the dotmatrix readout. Focus rings are never removed.
- A visually hidden list repeats every label, value and percentage.
- Motion respects `prefers-reduced-motion`.

## Do / Don't

- Do keep segments to five or fewer; merge small values into "Other".
- Don't put essential text only in the centre — it mirrors the readout and legend.

## Interaction upgrade

- Slices fade in once on mount with a capped stagger (index x 40ms, max 240ms) and render at full opacity immediately under reduced motion. Legend controls are 44px targets with pressed state styling. The example autoplays the dataset toggle every 2.6s until interacted with.
