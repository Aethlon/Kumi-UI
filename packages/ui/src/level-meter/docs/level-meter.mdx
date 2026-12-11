# Level Meter

Ascending segmented level meter. Segments are colored by position — emerald in the lower two thirds, amber near the top, rose at the peak — and fill proportionally to the value.

## Installation

```bash
npx shadcn@latest add @kumi/level-meter
```

## Usage

```tsx
import { LevelMeter } from "@kumi/ui/level-meter"

export function LevelMeterDemo() {
  return <LevelMeter value={58} label="Input level" variant="boxed" />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Level percent, clamped to 0–100 |
| `label` | `string` | `"Level"` | Accessible name and heading |
| `segments` | `number` | `12` | Number of ascending segments |
| `showPercent` | `boolean` | `true` | Percentage readout |
| `variant` | `"default" \| "boxed"` | `"default"` | Bare meter or card shell |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Width cap |

## Accessibility

- Root carries `role="meter"` with `aria-valuenow`, `aria-valuemin=0`, `aria-valuemax=100`, `aria-label`, and `aria-valuetext` as a percentage.
- The segmented track is `aria-hidden`; the percentage is visible text.

## Motion

- Segment colors tween with the smooth ease over `--duration-layout`; `prefers-reduced-motion` collapses it via the token layer. Segments change with a capped sweep stagger (20ms per segment, max 160ms) so a rise/fall reads across the meter.
- The percent restages with `s02-pop-in` when `value` changes, and the band is printed in words (`quiet`/`moderate`/`loud`, also in `aria-valuetext` and `data-band`) — segment colour never carries the meaning alone.
- The example cycles level stages every 2.6s, pauses on hover/focus, and hands over permanently on first interaction.

## When to use

- Audio input, load, and saturation levels where the top zone is a warning.

## When not to use

- For charge — use `BatteryMeter`. For a graded score — use `ScoreMeter`.
