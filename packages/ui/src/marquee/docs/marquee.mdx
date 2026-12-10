# Marquee

Continuous edge-faded ticker. The item row is repeated an even number of times
and the track shifts by exactly half its width, so the loop is seamless; hover
or focus pauses it.

## Installation

```bash
npx shadcn@latest add @kumi/marquee
```

## Usage

```tsx
import { Marquee } from "@kumi/ui/marquee"

export default function MarqueeDemo() {
  return (
    <div className="grid max-w-xl gap-3">
      <Marquee
        items={[
          <span key="a" className="font-dotmatrix text-xs text-foreground">RELAY-07 LIVE</span>,
          <span key="b" className="font-dotmatrix text-xs text-muted-foreground">128 RUNS TODAY</span>,
          <span key="c" className="font-dotmatrix text-xs text-foreground">EU-WEST-1 HEALTHY</span>,
        ]}
      />
      <Marquee
        items={[<span key="a" className="font-dotmatrix text-xs">SHIPPED · 4K60</span>]}
        direction="right"
        speed={34}
      />
    </div>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `ReactNode[]` | required | Cells rendered in the ticker. |
| `className` | `string` | - | Classes merged onto the root. |
| `speed` | `number` | `30` | Seconds for one full loop. |
| `direction` | `"left" \| "right"` | `"left"` | Travel direction. |
| `repeat` | `number` | `4` | Copies of the row; rounded up to an even number so the -50% shift stays seamless. |
| `fade` | `boolean` | `true` | Fade both edges with a mask. |
| `label` | `string` | - | Accessible name. When set, every visual copy is hidden from assistive tech. |

## Accessibility

- Without `label`, the first copy is ordinary readable content and every
  duplicate copy is `aria-hidden`, so a screen reader reads the ticker once.
- With `label`, the root carries the accessible name and all visual copies are
  `aria-hidden` - use it when the cells are decorative or would read as noise.
- The ticker is presentation only: nothing inside it is required for the task,
  and the edge fade never hides an interactive target (the track pauses on
  hover and focus-within).
- `prefers-reduced-motion: reduce` stops the loop outright via the shared
  choreography tokens; the content stays fully readable.
- On viewports under 640px the shared mobile-stillness rule freezes ambient
  tickers, so phones see a static row with no compositor work.

## Motion

- One CSS `translateX(-50%)` keyframe on a `w-max` track, linear and infinite:
  constant velocity, no easing at the seam because there is no seam.
- `animationDuration` and `animationDirection` are the only per-instance
  knobs; the keyframe and the seamless geometry stay shared.
- Pauses on hover (track and root) and on focus-within; resumes on leave.
- Only `transform` animates; `min-height` on the track reserves the line box so
  a late font load cannot shift the page.

## When to use

- A band of short, non-essential status phrases, logos or tags.
- Editorial dividers between sections that should keep a low ambient motion.

## When not to use

- Anything a user must read completely, click, or that carries unique status -
  a ticker hides content off-screen by design.
- Long sentences; keep cells short so the loop reads in one pass.
- On top of a busy animated background; one ambient motion per region.
