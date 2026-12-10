# Stopwatch Card

Elapsed time counting up in `MM:SS.t` dotmatrix, with Start/Pause, Lap and Reset. Each lap records its split and total; the laps list is an ordered list.

## Installation

```bash
npx shadcn@latest add @kumi/stopwatch-card
```

## Usage

```tsx
import { StopwatchCard } from "@kumi/ui/stopwatch-card"

export function BuildDemo() {
  return (
    <StopwatchCard
      label="Build time"
      onLap={(lap) => logSplit(lap)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Stopwatch"` | Card heading |
| `initialElapsedMs` | `number` | `0` | Starting elapsed time (also the Reset target) |
| `intervalMs` | `number` | `100` | Tick cadence |
| `running` / `defaultRunning` | `boolean` | `false` | Controlled / initial running state |
| `onRunningChange` | `(running: boolean) => void` | — | Called on Start/Pause/Reset |
| `onLap` | `(lap: StopwatchLap) => void` | — | Called with `{ index, elapsedMs, deltaMs }` per lap |
| `showControls` | `boolean` | `true` | Hide the control row for read-only timers |
| `emptyLapsLabel` | `string` | `"No laps yet"` | Laps empty-state copy |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and readout size |

## Accessibility

- Root is `role="timer"` labelled `"Stopwatch: <label>: <time> elapsed, <n> laps"`; ticks are not announced live.
- Lap is disabled unless running; laps are a real ordered list.

## Motion

- The interval is cleared on pause and unmount. No decorative animation, so `prefers-reduced-motion` needs no special case beyond the token transitions.

## When to use

- Timing builds, drills, live sessions with splits.

## When not to use

- Time remaining — use `TimerCard` or `CountdownCard`.
