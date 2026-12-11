# Countdown Card

A deadline countdown as four big dotmatrix units — days, hours, minutes, seconds — with a status badge, optional elapsed progress (pass `durationMs`), and Pause/Resume/Reset controls. `onComplete` fires once at zero.

## Installation

```bash
npx shadcn@latest add @kumi/countdown-card
```

## Usage

```tsx
import { CountdownCard } from "@kumi/ui/countdown-card"

export function LaunchDemo() {
  return (
    <CountdownCard
      label="Launch window"
      target={Date.now() + 1000 * 60 * 5}
      durationMs={1000 * 60 * 5}
      onComplete={() => goLive()}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `target` | `Date \| number \| string` | — | Moment the countdown reaches zero |
| `label` | `string` | `"Countdown"` | Card heading |
| `durationMs` | `number` | — | Total span; enables the progress bar and Reset span |
| `intervalMs` | `number` | `1000` | Tick cadence |
| `paused` / `defaultPaused` | `boolean` | `false` | Controlled / initial paused state |
| `onPausedChange` | `(paused: boolean) => void` | — | Called on Pause/Resume/Reset |
| `onComplete` | `() => void` | — | Fired once at zero |
| `completeLabel` | `string` | `"Complete"` | Badge caption at zero |
| `showControls` | `boolean` | `true` | Hide the Pause/Reset row for read-only countdowns |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and numeral size |

## Accessibility

- Root is `role="timer"` with a full-sentence `aria-label` (`"Launch window: 0 days, 0 hours, 2 minutes, 35 seconds remaining, paused"`); unit cells are not announced per tick.
- Pause/Reset are real `Button`s.

## Motion

- The interval is cleared while paused, at zero and on unmount. Cells swap in place with no decorative animation, and the progress fill is static under `prefers-reduced-motion`.

## When to use

- Launch windows, maintenance deadlines, trial expiry.

## When not to use

- A fixed-length timer with no calendar target — use `TimerCard`; elapsed time — use `StopwatchCard`.

## Motion & interaction

Changing digits crossfade once per value; pause exposes aria-pressed and data-paused, and the status badge tweens between Remaining/Paused/Complete. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
