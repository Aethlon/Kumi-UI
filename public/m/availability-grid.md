# Availability Grid

Single-service availability card — a headline uptime percentage, a failed-check caption, and one thin full-height segment per health check, with failures clustered in rose. The dense sibling of Status Matrix for one service at a time.

## When to use

- Use it to show one service's recent check history at a glance (a 60-minute window, a deploy, a probe).
- Do not use it for several services at once (use Status Matrix), or for multi-step run progress (use Batch Progress).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/availability-grid
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

```tsx
import { AvailabilityGrid } from "@kumi/ui/availability-grid"

export function ServiceCard() {
  return (
    <AvailabilityGrid
      uptime={99.8}
      segments={[
        "ok", "ok", "ok", "failed", "degraded", "ok",
        "ok", "failed", "failed", "ok", "ok", "ok",
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `segments` | `AvailabilitySegmentState[]` | `—` | One segment per check, oldest first. Empty renders a "No checks in this range" state. |
| `uptime` | `number` | `—` | Headline uptime percentage, e.g. `99.8` renders as `99.80%`. |
| `label` | `string` | `"Availability"` | Top-left label. |
| `scopeLabel` | `string` | `"health checks"` | Top-right muted scope text. |
| `failedCount` | `number` | derived | Caption count. Defaults to the number of `failed` plus `degraded` segments. |
| `windowMinutes` | `number` | `60` | Range length in minutes for the axis (`"<n>m ago"` / `"now"`) and tooltip offsets. |
| `formatValue` | `(value: number) => string` | two decimals | Formats the headline value. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet (no border/background) for embedding in a surface. |
| `size` | `"sm" \| "md"` | `"md"` | Strip height: `h-10` compact or `h-14` full. |
| className | string | — | Merged after the component classes |

### Segment states

| State | Tone | Tooltip label |
| --- | --- | --- |
| `"ok"` | Foreground at 25% (light grey in light mode) | Operational |
| `"failed"` | Rose | Failed |
| `"degraded"` | Rose at 50% (lighter pink) | Degraded |
| `"nodata"` | Foreground at 10% | No data |

The caption derives from the data: `"<count> failed checks in this range"`, or `"No failed checks in this range"` when the count is zero. Pass `failedCount` only when the caption should differ from the segment-derived count.

## Variants

- `variant="quiet"` drops the card chrome so the grid can sit inside another surface.
- `size` sets the strip height only (`sm` compact, `md` full-height); segment tones are identical at every size.
- Segment tones are purposeful telemetry signals only: neutral grey for operational checks, rose for failed, lighter rose for degraded, and the faint track for no data.

## Accessibility

- The strip is a single `role="img"` whose `aria-label` summarises the card (`"Availability 99.80% over the last 60 minutes, 11 failed checks"`); meaning never rides on colour alone because the headline and caption restate it in text.
- The strip is keyboard focusable (`focus-visible:ring-3`). Arrow keys move the active segment (oldest to newest), `Home`/`End` jump to the ends, and the active segment is restated in the tooltip chip via `aria-describedby`.
- Hovering or arrowing to a segment highlights it and shows a chip following its position (`"Failed · 12m ago"`, `"Operational · 12m ago"`); the chip is never the only path, since the keyboard reaches the same readout.
- The segment mount stagger and hover transitions collapse under `prefers-reduced-motion` (`motion-reduce:transition-none`); the correct end state renders immediately.
- The axis (`"<n>m ago"` / `"now"`) uses the dotmatrix face with tabular figures; all other text stays `font-normal`.

## Do / Don't

- Do keep `segments` ordered oldest first and honest — the caption and tooltips derive from it.
- Do restate failures in text (headline, caption, accessible summary), never by colour alone.
- Don't pass a `failedCount` that disagrees with the segments unless the caption is intentionally sourced elsewhere (e.g. a wider window than the strip).
- Don't animate segments with timers in the component; drive them from your own monitoring state (see the example's New sample button).
