# Timer Card

A countdown over a fixed duration: big `MM:SS` dotmatrix readout, an elapsed progress bar, and Start/Pause/Reset controls. `onComplete` fires exactly once when the timer hits zero.

## Installation

```bash
npx shadcn@latest add @kumi/timer-card
```

## Usage

```tsx
import { TimerCard } from "@kumi/ui/timer-card"

export function TimerDemo() {
  return (
    <TimerCard
      label="Focus timer"
      durationMs={60_000}
      onComplete={() => signalDone()}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `durationMs` | `number` | — | Full countdown length; changing it resets the remaining time |
| `initialRemainingMs` | `number` | `durationMs` | Starting remaining time (also the Reset target) |
| `intervalMs` | `number` | `1000` | Tick cadence |
| `running` / `defaultRunning` | `boolean` | `false` | Controlled / initial running state |
| `onRunningChange` | `(running: boolean) => void` | — | Called on every toggle, reset and completion |
| `onComplete` | `() => void` | — | Fired once when remaining hits zero |
| `showControls` | `boolean` | `true` | Hide the Start/Pause/Reset row for read-only timers |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and readout size |

## Accessibility

- Root is `role="timer"` with a sentence label (`"Focus timer: 00:57 remaining, running"`); per-second ticks are not announced live.
- Controls are real `Button`s with visible focus rings.

## Motion

- The interval is cleared on pause, completion and unmount. The progress fill eases with the snappy token and is static under `prefers-reduced-motion`; the readout itself is content, not decoration.

## When to use

- Focus timers, hold-to-resend waits, timed drills.

## When not to use

- A calendar deadline — use `CountdownCard`; elapsed time — use `StopwatchCard`.
