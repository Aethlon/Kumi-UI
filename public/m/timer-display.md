# Timer Display

Stopwatch with start / pause / reset controls, an optional elapsed cap, and `onTick` / `onComplete` callbacks.

## Installation

```bash
npx shadcn@latest add @kumi/timer-display
```

## Usage

```tsx
import { TimerDisplay } from "@kumi/ui/timer-display"

export function TimerDisplayDemo() {
  return <TimerDisplay label="Session" maxMs={5 * 60 * 1000} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Timer"` | Heading above the readout |
| `initialMs` | `number` | `0` | Elapsed start value |
| `autoStart` | `boolean` | `false` | Start counting on mount |
| `maxMs` | `number` | — | Cap; reaching it stops the watch and fires `onComplete` once |
| `showCentiseconds` | `boolean` | `true` | Render `.00` centiseconds |
| `intervalMs` | `number` | `100` | Tick cadence |
| `onTick` | `(elapsedMs: number) => void` | — | Fired every tick |
| `onComplete` / `onReset` | `() => void` | — | Cap reached / reset pressed |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and readout size |

## Accessibility

- Readout carries `role="timer"` with a spoken label including running/paused state.
- Start/Pause and Reset are real buttons with visible `focus-visible` rings and phosphor `weight="light"` icons.
- The tick interval is cleared on pause and on unmount.

## Motion

- Text swaps at the tick cadence; no decorative animation, so `prefers-reduced-motion` is inherently honoured.

## When to use

- Session timing, task timers, timed drills.

## When not to use

- For wall-clock time — use `ClockDisplay`. For a deadline — use `Countdown`.
