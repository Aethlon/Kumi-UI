# Chart Tooltip

Content shell for chart hover values: swatch, label and dotmatrix value rows plus an optional total.

## When to use

- Use it as the rendered content inside your chart library's tooltip layer.
- Do not use it for general-purpose hints; use the overlay tooltip for those.

## Install

```tsx
import { ChartTooltip } from "@kumi/ui/chart-tooltip"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | — | Hovered point label, shown in dotmatrix caps |
| entries | ChartTooltipEntry[] | — | Rows: `label`, pre-formatted `value`, optional `color` CSS var |
| total / totalLabel | string \| number / string | — / Total | Optional hairline-separated total row |
| children | ReactNode | — | Extra footer content under the rows |

Default swatches cycle `--chart-1` … `--chart-5`.

## Variants

`variant: default | quiet`, `size: sm | md | lg`.

## Accessibility

- Renders `role="tooltip"` with an accessible name derived from the point label.
- Values arrive pre-formatted, so screen readers hear the same units sighted readers see.
- The shell itself is static; positioning and focus behaviour belong to the chart layer.

## Do / Don't

- Do format values (units, grouping) before passing them in.
- Don't put interactive controls inside the tooltip content.

## Interaction

- The surface stages in with `data-open:s02-tooltip-in` (exit: `data-closed:s02-tooltip-out`), entries stagger in, and the total re-pops when it changes — all instant under reduced motion. The example cycles chart points every 2.6s until the reader picks one.
