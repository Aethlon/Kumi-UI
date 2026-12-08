import { StreamingText } from "@kumi/ui/streaming-text"

# StreamingText

StreamingText reveals a finished string gradually, a few characters at a time, with a small breathing brand caret trailing the newest characters. It gives an agent reply the pacing of a live stream — the sense that text is being composed now — without the caller having to chunk tokens by hand.

Pass it the complete text and it plays the reveal once, fires `onComplete`, and leaves the full string on screen. Changing the `text` prop replays the reveal from the start, which makes it ideal for one-shot status lines, short answers, and transcript moments where motion sells liveness.

## Installation

```bash
npx shadcn@latest add @kumi/streaming-text
```

## Usage

```tsx
import { StreamingText } from "@kumi/ui/streaming-text"

<p className="max-w-md text-base font-normal text-foreground">
  <StreamingText text="I will reuse the existing design tokens and consolidate the settings layout. Type checking passed on the first run." />
</p>
```

<div className="mt-6 max-w-md">
  <p className="text-base font-normal text-foreground"><StreamingText text="Indexed 128 sources across the workspace. No stale relays found, and the run is clear to continue." /></p>
</div>

## API

- `text` — required. The full string to reveal. The reveal restarts from zero whenever this value changes.
- `speed` — interval in milliseconds between ticks. Defaults to `14`.
- `chunk` — characters revealed per tick. Defaults to `2`, roughly 140 characters per second at the default speed — raise it for long strings.
- `showCursor` — shows the trailing caret while revealing. Defaults to `true`. The caret disappears the moment the text completes.
- `onComplete` — fires once when the final characters land, or immediately under reduced motion.
- `className` — additional classes merged onto the root span. Whitespace is preserved, so newlines in `text` render as line breaks.
- Replay behaviour — the count resets on every `text` change, so swapping in a new answer replays the stream rather than appending to it.
- Completion — `onComplete` fires exactly once per reveal, including the reduced-motion fast path.

## Accessibility

The root span is an `aria-live="polite"` region and the caret is hidden from assistive tech, so the text itself is the announcement. Users with `prefers-reduced-motion` skip the reveal entirely: the full text renders at once and `onComplete` fires immediately. Because every tick updates a live region, keep streamed strings to short lines and status sentences; for long-form answers use AiAnswer, which streams into a paragraph built for reading rather than a live-region ticker.

## Motion

Reveal is interval-driven rather than spring-driven: two characters every 14ms by default, steady and mechanical. The caret uses the shared breathing utility while text is in flight. There is no fade, slide, or layout animation, and nothing overshoots — the eye should track the growing edge of text and nothing else. Raising `chunk` shortens the show without changing its character.

## When to use

- Short agent status lines and one-shot replies where a stream feel adds liveness.
- Transcript moments after a tool call, summarising what just happened.
- Any complete string you want paced out for readability instead of landed at once.
- Paired with a ToolCall finishing, so the transcript reads as action, then narration.
- Empty-state or onboarding lines that benefit from feeling freshly written.
- Short error or warning notices you want read at stream pace, not skimmed.

## When not to use

- True token-by-token SSE streams: StreamingText resets when `text` changes, so feeding it growing chunks restarts the reveal. Let AiAnswer own token appends instead.
- Long-form answers, code, or anything users must copy mid-stream — land the full text at once.
- Static labels, headings, or documentation prose, where motion implies a live system that is not there.
