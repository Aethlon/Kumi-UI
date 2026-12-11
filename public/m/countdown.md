# Countdown

Target-based countdown rendered as days / hours / minutes / seconds cells, with pause support and a once-only `onComplete`.

## Installation

```bash
npx shadcn@latest add @kumi/countdown
```

## Usage

```tsx
import { Countdown } from "@kumi/ui/countdown"

export function CountdownDemo() {
  return <Countdown target={Date.now() + 1000 * 60 * 5} label="Launch window" />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `target` | `Date \| number \| string` | — | Moment the countdown reaches zero |
| `label` | `string` | `"Countdown"` | Heading above the cells |
| `paused` | `boolean` | `false` | Freezes the remaining time; the interval is cleared |
| `intervalMs` | `number` | `1000` | Tick cadence |
| `onComplete` | `() => void` | — | Fired once when the remaining time hits zero |
| `completeLabel` | `string` | `"Complete"` | Caption shown at zero |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and numeral size |

## Accessibility

- Root carries `role="timer"` with a full sentence `aria-label` (e.g. “2 days, 3 hours remaining, paused”); the per-cell updates are not announced live.
- Numerals use the dotmatrix face with tabular figures.
- The interval is always cleaned up on unmount.

## Motion

- No decorative animation: cells swap at the tick cadence, so `prefers-reduced-motion` needs no special case.

## When to use

- Launch windows, maintenance deadlines, trial expiry.

## When not to use

- For elapsed time counting up — use `TimerDisplay`.

## Interaction

- Each unit value fades in when it changes, the Remaining/Paused/Complete caption tweens colour, and the root exposes `data-paused` and `data-expired`. The complete word is printed beside its emerald tone, never colour alone.
