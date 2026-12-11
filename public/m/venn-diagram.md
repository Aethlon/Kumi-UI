# Venn Diagram

Two or three overlapping sets with derived region counts. Hand-rolled SVG — no chart library.

## Installation

```bash
npx shadcn@latest add @kumi/venn-diagram
```

## Usage

```tsx
import { VennDiagram } from "@kumi/ui/venn-diagram"

export default function Demo() {
  return (
    <VennDiagram
      title="Tool overlap"
      overlap={30}
      allOverlap={10}
      sets={[
        { label: "Search", value: 100 },
        { label: "Draft", value: 80 },
        { label: "Review", value: 60 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sets` | `{ label: string; value: number; color?: string }[]` | — | Two or three sets; radius scales with √value |
| `overlap` | `number` | 30% of smallest set | Pairwise overlap count |
| `allOverlap` | `number` | 35% of `overlap` | Three-way centre count (three sets only) |
| `title` | `string` | — | Header text; also seeds the accessible name |
| `ariaLabel` | `string` | derived from title | Overrides the SVG `role="img"` label |
| `highlightedIndex` / `defaultHighlightedIndex` | `number \| null` | — / `null` | Controlled / initial highlighted set |
| `onHighlightedChange` | `(index \| null) => void` | — | Fired on hover, focus, press and keyboard toggle |
| `showLegend` | `boolean` | `true` | Legend row of per-set buttons (44px touch targets) |
| `formatValue` | `(value: number) => string` | locale number | Formats set and region counts |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface or bare plot |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Container padding scale |
| `className` | `string` | — | Merged onto the root |

Region counts are derived by inclusion–exclusion and clamped at zero, so pass overlaps that are consistent with the set totals.

## Accessibility

- The SVG carries `role="img"` and an `aria-label` summarising the chart.
- Every set circle is focusable; hover and focus emphasise the set and update the dotmatrix readout. `Enter`/`Space` toggles the highlight. Focus rings are never removed.
- A visually hidden list repeats every set total and every region count.
- Circles settle in once on mount (staggered ≤300ms total); the readout re-pops per highlight. Under `prefers-reduced-motion` everything renders at its final state instantly.
- The living example cycles the highlighted set every 2.6s, pauses on hover/focus, hands over on first press, and stays static under reduced motion.

## Do / Don't

- Do pass measured overlaps — defaults are estimates for layout only.
- Don't use for more than three sets; use `heatmap-chart` for many-way intersections.
