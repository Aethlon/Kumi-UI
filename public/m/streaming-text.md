# StreamingText

StreamingText reveals a finished string gradually - a few characters or whole
words at a time - with a small breathing caret trailing the newest segment. It
gives an agent reply the pacing of a live stream without the caller having to
chunk tokens by hand.

Pass it the complete text and it plays the reveal once, fires `onComplete`, and
leaves the full string on screen. Changing `text` replays the reveal, and `loop`
repeats it after a hold. The unrevealed remainder stays in flow invisibly, so
the line reserves its final box from the first frame and nothing below shifts.

Built from the React Bits **Text Type** (typing with a caret) and **Split Text**
(word or character granularity) techniques, adapted to Kumi tokens.

## Installation

```bash
npx shadcn@latest add @kumi/streaming-text
```

## Usage

```tsx
import { StreamingText } from "@kumi/ui/streaming-text"

export default function StreamingTextDemo() {
  return (
    <div className="grid max-w-md gap-4">
      <p className="text-sm font-normal leading-relaxed text-foreground">
        <StreamingText
          text="I reused the existing design tokens and consolidated the settings layout."
          speed={14}
          chunk={2}
          loop
        />
      </p>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        <StreamingText
          text="bun run typecheck · 0 errors"
          cursor="block"
          speed={90}
          chunk={1}
          reveal="words"
          loop
        />
      </p>
    </div>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | required | Full string to reveal. |
| `speed` | `number` | `18` | Milliseconds between ticks. |
| `chunk` | `number` | `2` | Segments revealed per tick. |
| `startDelay` | `number` | `0` | Milliseconds before the first segment. |
| `cursor` | `"bar" \| "block" \| "underline" \| "none"` | `"bar"` | Caret style while revealing. |
| `showCursor` | `boolean` | `true` | Deprecated; use `cursor="none"`. |
| `reveal` | `"chars" \| "words"` | `"chars"` | Reveal granularity. |
| `loop` | `boolean` | `false` | Repeats the stream after `loopDelayMs`. |
| `loopDelayMs` | `number` | `2200` | Hold time between loop cycles. |
| `onComplete` | `() => void` | - | Fires once per reveal, including the reduced-motion fast path. |
| `className` | `string` | - | Classes merged onto the root span. |

## Accessibility

- The root carries the final text as its accessible name (`aria-label`); the
  animated layer and the caret are `aria-hidden`, so assistive tech gets the
  finished string once, never every tick.
- The full text is present in the DOM from the first render (part of it
  invisible), so the component never changes the page's layout while streaming.
- `prefers-reduced-motion: reduce` skips the reveal entirely: the full text
  renders at once, no caret is drawn, and `onComplete` fires immediately.
- Hover or focus pauses the loop between cycles; the stream itself is never
  hover-only.

## Motion

- Segments land on an interval; only the newest chunk carries a short
  `opacity 0.3 → 1` settle on `ease-snappy`, so the eye tracks the growing edge.
- The caret uses the shared breathe/blink utilities (`opacity` only).
- No fade, slide or layout animation; nothing overshoots. The remainder's
  invisible box owns layout, so the reveal is paint-only.

## When to use

- Short agent status lines and one-shot replies where a stream feel adds liveness.
- Transcript moments after a tool call, summarising what just happened.
- Terminal-style command echoes (`reveal="words"` reads well for these).

## When not to use

- True token-by-token SSE streams: StreamingText resets when `text` changes, so
  feeding it growing chunks restarts the reveal. Let AiAnswer own token appends.
- Long-form answers, code, or anything users must copy mid-stream.
- Static labels or headings, where motion implies a live system that is not there.
