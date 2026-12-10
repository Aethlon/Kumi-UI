# Telemetry Strip

A strip of live channel readouts that tick on an interval, with a pause/resume control. The interval is always cleaned up on pause and unmount.

## Installation

```bash
npx shadcn@latest add @kumi/telemetry-strip
```

## Usage

```tsx
import { TelemetryStrip } from "@kumi/ui/telemetry-strip"

return (
  <TelemetryStrip
    channels={[
      { id: "cpu", label: "CPU", value: 42, unit: "%", min: 5, max: 95 },
      { id: "mem", label: "Memory", value: 61, unit: "%", min: 10, max: 95 },
    ]}
    intervalMs={1200}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `channels` | `TelemetryChannel[]` | CPU/memory/network sample | `id`, `label`, `value`, `unit?`, `min?`, `max?`, `decimals?`. |
| `intervalMs` | `number` | `1200` | Tick period. |
| `running` / `defaultRunning` | `boolean` | — / `true` | Controlled / initial ticking. |
| `onRunningChange` | `(running) => void` | — | Fires from the pause control. |
| `onTick` | `(values, tick) => void` | — | Fires after every tick. |
| `variant` / `size` | cva | `default` / `md` | Chrome and density. |

## Accessibility

- The pause control is a native button (`Pause updates` / `Resume updates`) with a focus ring.
- A printed `LIVE`/`PAUSED` state and tick counter accompany the dot; values are dotmatrix text.

## Motion

- The live dot breathes with `s02-breathe` and is static under `prefers-reduced-motion`.
- Values update in place; layout never shifts.

## When to use

- A compact live band across a monitoring panel.

## When not to use

- Real sensor streams — feed your own values via `onTick`/controlled channels and keep `defaultRunning={false}`.
