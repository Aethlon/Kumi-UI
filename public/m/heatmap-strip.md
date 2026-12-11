# Heatmap Strip

A single intensity row: cells ramp from muted (empty) to brand (peak), with a peak readout, hover/focus readout and a Less/More legend.

## When to use

- Use it for compact intensity-over-time strips (load, traffic, errors per hour/day).
- Do not use it for calendar-shaped data - use `CalendarHeatmap` or `ContributionGraph`.

## Usage

```tsx
import { HeatmapStrip } from "@kumi/ui/heatmap-strip"

<HeatmapStrip values={[0.1, 0.5, 0.9]} unit="load" />
<HeatmapStrip cells={[{ label: "Mon 09:00", value: 42 }]} maxValue={100} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Intensity"` | Heading |
| `cells` | `HeatmapStripCell[]` | - | `{ value, label?, date? }` per cell |
| `values` | `number[]` | 48-cell sample | Raw values oldest first; ignored when `cells` is set |
| `maxValue` | number | max of data | Scale ceiling |
| `unit` | string | - | Appended to readout values |
| `showLegend` | boolean | `true` | Less/More legend |
| `onCellHover` / `onCellSelect` | `(cell, index) => void` | - | Cell callbacks |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding and cell height |

## Variants

- `variant`: `default` or `quiet`. `size`: padding/cell height. Values \<= 1 render as percentages in the readout.

## Accessibility

- Cells are buttons with `title` and `aria-label` (label + value).
- The readout is `aria-live` and follows hover and keyboard focus. Color is never the only signal.
- Hover lift is disabled under `prefers-reduced-motion`.

## Motion

- Cells stagger in once on mount through a wrapper span (`s02-list-in`, capped at 290ms), so each button keeps its own hover lift, press (`active:scale-[0.98]`) and focus ring afterwards.
- Every cell is at least 44px tall on touch widths; hover and focus both drive the readout, and leaving a cell clears the hover state.
- The example alternates quiet/peak ranges every 2.6s, pauses on hover/focus, and hands over permanently on the first cell selection.

## Do / Don't

- Do set `maxValue` when comparing strips so the ramp stays comparable.
- Don't exceed ~90 cells - split or aggregate instead.
