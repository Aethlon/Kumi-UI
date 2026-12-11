# Uptime Strip

A day-per-cell uptime strip with a computed average, hover/focus readout, selectable days and a status legend.

## When to use

- Use it for a service or endpoint history at a glance (90 days is the default sample).
- Do not use it for metrics that need axes - use a line chart instead.

## Usage

```tsx
import { UptimeStrip } from "@kumi/ui/uptime-strip"

<UptimeStrip
  service="api"
  days={[{ date: "2026-12-10", status: "up", uptime: 99.98 }]}
  onDayHover={(day) => console.log(day.status)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Uptime"` | Heading above the strip |
| `service` | string | - | Appended to the heading |
| `days` | `UptimeStripDay[]` | 90-day sample | Oldest first; each day has `status`, optional `uptime` % and `label` |
| `endDate` | string \| Date | today | Anchor for generated dates |
| `showLegend` | boolean | `true` | Status legend visibility |
| `onDayHover` | `(day, index) => void` | - | Fired on hover/focus of a cell |
| `onDaySelect` | `(day, index) => void` | - | Fired on activation |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding and cell height |

## Variants

- `variant`: `default` (ash card) or `quiet` (page background).
- `size`: `sm`, `md`, `lg` - padding and strip height. Dates/values use `font-dotmatrix`.

## Accessibility

- Every cell is a button with a full `title` and `aria-label` (date, status, uptime, label).
- The strip is a labelled `group`; the readout is `aria-live="polite"` and also updates for keyboard focus.
- Hover lift collapses under `prefers-reduced-motion`.

## Do / Don't

- Do pass real incidents via `label` so the tooltip explains red cells.
- Don't rely on color alone - the readout spells the status out in text.

## Motion

Day cells are 44px tall on touch screens with press feedback, and hover/focus/select all drive the same printed readout. The docs example slides the recent outage every 2.6s until hovered, focused, or a day is chosen, and is static under reduced motion.
