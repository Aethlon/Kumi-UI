# Telemetry Card

A single live channel: ticking dotmatrix value, status, tick counter, a meter against its bounds, and a pause control. The interval is cleared on pause and unmount.

## Installation

```bash
npx shadcn@latest add @kumi/telemetry-card
```

## Usage

```tsx
import { TelemetryCard } from "@kumi/ui/telemetry-card"

return <TelemetryCard label="CPU load" value={64} unit="%" warnAt={85} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Caption above the value. |
| `value` | `number` | `42` | Starting value; walks by −2…+2 per tick. |
| `unit`, `decimals` | `string`, `number` | —, `0` | Suffix and precision. |
| `min`, `max` | `number` | `0`, `100` | Meter bounds and walk clamps. |
| `warnAt` | `number` | — | At/above this the status reads `Warning`. |
| `intervalMs` | `number` | `1200` | Tick period. |
| `running` / `defaultRunning` | `boolean` | — / `true` | Controlled / initial ticking. |
| `onRunningChange`, `onTick` | callbacks | — | Toggle and per-tick notifications. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

## Accessibility

- The meter is `role="meter"` with min/max/now and a text value.
- Pause is a labelled native button; status is printed text, never colour alone. The live dot is still under reduced motion.

## Motion

- Meter width eases with `--ease-smooth`; the dot breathes via `s02-breathe`, which the global reduced-motion CSS parks.

## Interaction

- The pause control is a 44px touch target with press feedback. The meter width tweens between ticks, the status dot tweens colour, and status is always printed text (Live, Warning or Paused).

## When to use

- One watched signal per panel.

## When not to use

- Several signals in one band — use `telemetry-strip`.
