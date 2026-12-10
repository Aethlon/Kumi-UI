# Bento Grid

A fixed-track grid where tiles span columns/rows to form a bento arrangement - feature grids and metric walls.

## Installation

```tsx
import { BentoGrid, BentoGridItem } from "@kumi/ui/bento-grid"
```

## Usage

```tsx
<BentoGrid columns="4">
  <BentoGridItem colSpan="2">Wide feature</BentoGridItem>
  <BentoGridItem surface="muted">Metric</BentoGridItem>
</BentoGrid>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` (grid) | `"2" \| "3" \| "4" \| "6"` | `"4"` | Track count (collapses at sm) |
| `gap` (grid) | `"sm" \| "md" \| "lg"` | `"md"` | Gap scale |
| `colSpan` (item) | `"1" \| "2" \| "3" \| "full"` | `"1"` | Responsive column span |
| `rowSpan` (item) | `"1" \| "2" \| "3" \| "auto"` | `"1"` | Responsive row span |
| `surface` (item) | `"default" \| "muted" \| "accent" \| "outline"` | `"default"` | Tile surface on token backgrounds |

## A11y

- Single column on mobile (390px), so reading order matches DOM order; spans only apply at sm+.
- Tiles are plain divs - give interactive tiles real buttons/links inside.

## Motion

- Tiles reveal once on mount with a 60ms stagger capped at 300ms (`s02-reveal`), so the wall assembles calmly instead of flashing in.
- The living example autoplays a tile rotation every ~2.6s: it pauses on hover/focus, hands over permanently on the first interaction, and stays static under `prefers-reduced-motion`.
- No layout property is transitioned - reordering is instant, only the entrance animates.

## Do / Don't

- Do reserve wide/row spans for the primary feature tile.
- Don't force span sums per row to look perfect at every width; let the grid flow.
