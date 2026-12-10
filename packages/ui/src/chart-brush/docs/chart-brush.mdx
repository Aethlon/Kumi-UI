# Chart Brush

A mini overview chart with a draggable brush window that selects a slice of the series.

## Installation

```bash
npx shadcn@latest add @kumi/chart-brush
```

## Usage

```tsx
import { useState } from "react"
import { ChartBrush } from "@kumi/ui/chart-brush"

const [brush, setBrush] = useState<[number, number]>([4, 17])

return <ChartBrush data={DATA} brush={brush} onBrushChange={setBrush} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `number[]` | sample series | Values shown in the preview and overview. |
| `label` | `string` | `"Chart brush"` | Caption above the preview. |
| `brush` | `[number, number]` | — | Controlled inclusive start/end indices. |
| `defaultBrush` | `[number, number]` | middle half | Initial window when uncontrolled. |
| `onBrushChange` | `(brush, values) => void` | — | Fires on drag, keyboard and reset. |
| `disabled` | `boolean` | `false` | Blocks dragging, keys and reset. |
| `variant` / `size` | cva | `default` / `md` | Card chrome and padding. |

## Accessibility

- Both handles are `role="slider"` controls: `←`/`→` move one point, `Shift` moves five, `Home`/`End` jump to the ends.
- The selected range is announced as text (`4–18 · 15 PTS`), never by the window position alone.
- Handles keep a visible focus-visible ring; dragging uses `touch-none` so touch pointers scrub instead of scrolling the page.

## Motion

- Bar opacity eases with `--ease-snappy`; there is no looping motion.
- `prefers-reduced-motion` collapses transitions globally.

## When to use

- Letting a reader narrow a long series before reading the detail chart.

## When not to use

- Inside tiny table cells — use a range input or a filter instead.
