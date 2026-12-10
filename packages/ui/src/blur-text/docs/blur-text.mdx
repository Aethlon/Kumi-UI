# Blur text

Word- or character-level blur-to-clear reveal. Each unit rises inside its own
overflow mask while its blur clears, staggered left to right on an eased tween.
The mask reserves the final layout from the first frame, so nothing below the
heading shifts.

Built from the React Bits **Split Text** (words/chars granularity, capped
stagger) and **Blur Text** (blur-to-clear) techniques, adapted to Kumi tokens.

## Installation

```bash
npx shadcn@latest add @kumi/blur-text
```

## Usage

```tsx
import { BlurText } from "@kumi/ui/blur-text"

export default function BlurTextDemo() {
  return (
    <div className="grid max-w-md gap-3">
      <h2>
        <BlurText
          text="Interfaces that resolve with intent"
          className="text-2xl font-semibold tracking-tight text-foreground"
        />
      </h2>
      <p>
        <BlurText
          text="Kinetic typography"
          split="chars"
          loop
          className="font-dotmatrix text-xs tracking-[0.22em] text-muted-foreground uppercase"
        />
      </p>
    </div>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | required | Text to reveal. Whitespace is normalized for words and preserved for chars. |
| `className` | `string` | - | Classes merged onto the root span. |
| `delay` | `number` | `0` | Seconds before the first unit starts. |
| `stagger` | `number` | `0.06` | Seconds between units. Compressed automatically so the whole line stays under ~0.72s of stagger. |
| `split` | `"words" \| "chars"` | `"words"` | Reveal granularity. |
| `loop` | `boolean` | `false` | Continuously enter and exit. |
| `loopDelayMs` | `number` | `2200` | Hold time between loop cycles. |

## Accessibility

- The root carries the final text as its accessible name (`aria-label`); every
  animated unit and mask is `aria-hidden`, so assistive tech never hears the
  scrambled intermediate state.
- The reveal is decorative: the final text is always in the DOM and in the
  accessibility tree from the first render.
- `prefers-reduced-motion: reduce` renders the final state immediately, with no
  blur, rise or loop.
- The loop pauses on hover and on focus, and resumes when the pointer or focus
  leaves.

## Motion

- Enter: `opacity 0 → 1`, `translateY(115% → 0)` inside an overflow mask,
  `blur(6px) → 0`, on the shared `ease-smooth` tween.
- Exit: the reverse with `ease-exit`, faster than the entrance.
- Only `transform`, `opacity` and `filter` animate; the mask owns layout, so no
  reflow occurs while the text moves.
- Long strings compress the stagger and drop the blur past the unit limit
  (32 words / 64 chars), so the reveal never drags.

## When to use

- Headings and hero lines that should resolve rather than pop in.
- Short labels where a character-level settle reads as precision.

## When not to use

- Body copy or anything a reader must start reading immediately.
- Long paragraphs: the per-unit masks are for display type, not prose.
- When the text is the only carrier of a live status update; use text-scramble
  or streaming-text for that.

## Related

- [`text-scramble`](#/docs/text-scramble) - deterministic decode reveal
- [`streaming-text`](#/docs/streaming-text) - incremental stream with a caret
- [`marquee`](#/docs/marquee) - continuous ticker
