# Vitals Card

Heart rate (live-walking), SpO2 and optional temperature beside a composed mini `EcgLine`, with a resting-range status and pause/resume.

## Installation

```bash
npx shadcn@latest add @kumi/vitals-card
```

## Usage

```tsx
import { VitalsCard } from "@kumi/ui/vitals-card"

return <VitalsCard bpm={72} spo2={98} temp={36.6} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Vitals"` | Card heading. |
| `bpm` | `number` | `72` | Starting heart rate; walks ±2 per tick, clamped 45–120. |
| `spo2` | `number` | `98` | Saturation percent. |
| `temp` | `number` | — | Temperature °C; omitting hides the cell. |
| `intervalMs` | `number` | `1400` | Tick period, cleared on pause/unmount. |
| `running` / `defaultRunning` | `boolean` | — / `true` | Controlled / initial monitoring. |
| `onRunningChange` | `(running) => void` | — | Toggle notifications. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

## Accessibility

- Values are printed text with units; the resting/elevated status is text, not colour alone.
- The mini ECG (`EcgLine`) is labelled and static under reduced motion; pausing also holds it.

## Motion

- BPM updates in place; the ECG sweep is motion-safe only (see `ecg-line`).

## When to use

- Patient/device summary panels with a live trace.

## When not to use

- Clinical diagnosis — schematic values only.
