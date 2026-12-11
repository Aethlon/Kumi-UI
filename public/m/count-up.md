# Count up

Animates a number from a start value to its target on an eased tween. The final
formatted value is reserved invisibly underneath the animated digits, so the
count never reflows the line. Strings (durations, padded IDs) render as-is.

## Installation

```bash
npx shadcn@latest add @kumi/count-up
```

## Usage

```tsx
import { CountUp } from "@kumi/ui/count-up"

export default function CountUpDemo() {
  return (
    <div className="flex flex-wrap items-baseline gap-8">
      <span className="font-dotmatrix text-4xl text-foreground">
        <CountUp value={128} loop />
      </span>
      <span className="font-dotmatrix text-2xl text-muted-foreground">
        <CountUp value={99.2} decimals={1} loop />
      </span>
      <span className="font-dotmatrix text-sm text-muted-foreground">
        <CountUp value={18420.5} decimals={1} prefix="$" suffix=" / mo" loop />
      </span>
    </div>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| string` | required | Target value. Strings render verbatim. |
| `start` | `number` | `0` | Value the tween begins from. |
| `duration` | `number` | `1.4` | Seconds for one count. |
| `decimals` | `number` | `0` | Fixed fraction digits (clamped to 0-6). |
| `separator` | `string` | `","` | Thousands separator; pass `""` to disable grouping. |
| `prefix` | `string` | `""` | Text before the number (currency, tilde). |
| `suffix` | `string` | `""` | Text after the number (units). |
| `loop` | `boolean` | `false` | Restarts the count after `loopDelayMs`. |
| `loopDelayMs` | `number` | `2200` | Hold time between loop cycles. |
| `className` | `string` | - | Classes merged onto the root span. |

## Accessibility

- For numeric values the root carries the final formatted value as its
  accessible name (`aria-label`); both visual layers are `aria-hidden`, so a
  screen reader hears the target once, never every frame.
- The final value is always present in the DOM (invisibly), which reserves width
  and keeps the page stable while the digits animate.
- Strings stay plain readable text with no label.
- `prefers-reduced-motion: reduce` renders the final value immediately.
- Hover or focus pauses the loop between cycles.

## Motion

- One eased `easeOutCubic` tween per run; `requestAnimationFrame` drives the
  value, and only text content changes - no transform or layout animation.
- `tabular-nums` keeps digit widths stable.
- On a `value` change the tween continues from the currently displayed number,
  so the delta reads as a delta rather than a restart from zero.
- The loop pauses on hover/focus and never runs under reduced motion.

## When to use

- KPI readouts, dashboard totals, prices and metrics that land on mount.
- Any number that changes while the user is looking and should read as a delta.

## When not to use

- Rapidly changing live counters (tokens, timers): the tween would never settle;
  update the text directly.
- Values whose digits carry meaning mid-animation (countdowns, deadlines).

## Related

- [`text-scramble`](#/docs/text-scramble) - decode reveal for labels
- [`marquee`](#/docs/marquee) - continuous ticker

## Interaction

- The tween continues from the currently displayed number when `value` changes, so deltas read as deltas. `loop` restarts after `loopDelayMs`, pauses while hovered or focused, and `data-loop`/`data-paused` expose the state; reduced motion settles on the final value.
