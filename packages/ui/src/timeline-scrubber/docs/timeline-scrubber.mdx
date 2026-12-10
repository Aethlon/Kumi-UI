# Timeline Scrubber

A ruler with tick labels and event markers under a playhead slider. Scrubbing, keyboard stepping, or pressing play moves one playhead; the readout always states the formatted position and the nearest event in text.

## Installation

```bash
npx shadcn@latest add @kumi/timeline-scrubber
```

## Usage

```tsx
import { TimelineScrubber } from "@kumi/ui/timeline-scrubber"

export default function TimelineScrubberDemo() {
  return (
    <TimelineScrubber
      label="Deploy window"
      defaultValue={26}
      formatValue={(v) => `T+${v}m`}
      markers={[{ value: 47, label: "Deploy live", tone: "emerald" }]}
      ticks={[
        { value: 0, label: "T+0m" },
        { value: 50, label: "T+50m" },
        { value: 100, label: "T+100m" },
      ]}
    />
  )
}
```

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `label` | `string` | Visible label and slider aria-label. |
| `value` / `defaultValue` | `number` | Controlled or uncontrolled playhead. |
| `onValueChange` | `(value: number) => void` | Fired on scrub and during playback. |
| `min` / `max` / `step` | `number` | Scale bounds and step. Defaults `0` / `100` / `1`. |
| `ticks` | `TimelineTick[]` | Ruler labels; five numeric ticks when omitted. |
| `markers` | `TimelineMarker[]` | Event diamonds on the ruler (`brand`, `emerald`, `amber`, `rose`, `muted`). |
| `formatValue` | `(value: number) => string` | Readout formatting, e.g. timestamps. |
| `showMarkers` | `boolean` | Hides markers and the nearest-event badge. |
| `disabled` | `boolean` | Disables slider and play button. |

Standard `div` attributes are forwarded to the root.

## Accessibility

- The playhead is a real slider: `Tab` to it, arrow keys step, `Home`/`End` jump.
- Position and the nearest event are repeated in a polite live region, never carried by thumb position alone.
- Play/pause is a labelled toggle button (`aria-pressed`); playback stops at the end.

## Motion

- Playhead and marker colour changes use 150ms eased tweens (`--ease-snappy`).
- All transitions collapse under `prefers-reduced-motion`; playback step logic is unchanged.

## When to use

- Scrubbing a replay, deploy window, recording, or any single-position timeline.

## When not to use

- For selecting a span - use `range-bar` instead.
- For reading many parallel rows - use `swimlane-chart` or `gantt-chart`.
