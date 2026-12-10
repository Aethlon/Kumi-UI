# Availability Strip

A day-per-cell availability strip. Each day can carry an availability percentage; the cell status is derived from it against a threshold, and the header reports the average and lowest day.

## When to use

- Use it for SLA / availability history where the number matters more than up/down state.
- Do not use it for raw uptime incidents - use `UptimeStrip` for that.

## Usage

```tsx
import { AvailabilityStrip } from "@kumi/ui/availability-strip"

<AvailabilityStrip days={[{ date: "2026-12-10", availability: 99.98 }]} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Availability"` | Heading |
| `days` | `AvailabilityStripDay[]` | 90-day sample | `availability` %, optional explicit `status`, optional `label` |
| `endDate` | string \| Date | today | Anchor for generated dates |
| `availableThreshold` | number | `99.9` | % at/above which a day is `available`; 99+ is `degraded`, below is `unavailable` |
| `showLegend` | boolean | `true` | Legend + threshold note |
| `onDayHover` / `onDaySelect` | `(day, index) => void` | - | Cell callbacks |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding and cell height |

## Variants

- `variant`: `default` or `quiet`. `size`: padding/cell height. Values use `font-dotmatrix`.

## Accessibility

- Cells are buttons with `title` and `aria-label` spelling out date, derived status and percentage.
- The strip is a labelled group; the readout is `aria-live` and follows hover and keyboard focus.
- Hover lift is disabled under `prefers-reduced-motion`.

## Do / Don't

- Do set `availableThreshold` to your SLA target.
- Don't pass both a conflicting `status` and `availability` - explicit status wins.
