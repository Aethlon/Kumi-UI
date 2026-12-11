# Status Strip

A day-per-cell service status strip (`operational`, `degraded`, `outage`, `maintenance`, `paused`, `unknown`) with an operational percentage, total incident count, hover readout and legend.

## Interaction

- Day cells are 44px tall on touch widths with press feedback, focus highlight and a polite readout. The strip scrolls inside its own container on narrow screens so it never widens the page at 390px.

## When to use

- Use it on status pages and service cards where the state per day is the story.
- Do not use it for continuous metrics - use `HeatmapStrip` or a chart.

## Usage

```tsx
import { StatusStrip } from "@kumi/ui/status-strip"

<StatusStrip
  title="Status - api"
  days={[{ date: "2026-12-10", status: "operational", incidents: 0 }]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Status"` | Heading, e.g. include the service name |
| `days` | `StatusStripDay[]` | 90-day sample | Oldest first; `status`, optional `incidents`, optional `label` |
| `endDate` | string \| Date | today | Anchor for generated dates |
| `showLegend` | boolean | `true` | Legend visibility |
| `onDayHover` / `onDaySelect` | `(day, index) => void` | - | Cell callbacks |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding and cell height |

## Variants

- `variant`: `default` or `quiet`. `size`: padding/cell height. Counts use `font-dotmatrix`.

## Accessibility

- Cells are buttons with `title` and `aria-label` (date, status, incidents, label).
- The strip is a labelled group; the readout is `aria-live` for hover and keyboard focus.
- Hover lift is disabled under `prefers-reduced-motion`.

## Do / Don't

- Do include `incidents` so outages are explained in text, not color alone.
- Don't pass more than ~90 days - switch to a calendar heatmap for longer ranges.
