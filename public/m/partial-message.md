# Partial Message

Incomplete message bubble for streams that stall or are still arriving — partial text, a breathing status dot, a trailing caret, and optional progress.

## Installation

```bash
npx shadcn@latest add @kumi/partial-message
```

## Usage

```tsx
import { PartialMessage } from "@kumi/ui/partial-message"

<PartialMessage text="I found three matching files" progress={56} />
```

## API

- `text` — partial snapshot received so far. `children` overrides it when set.
- `label` — status line under the bubble. Defaults to `Still sending…`.
- `progress` — optional 0–100 percentage (clamped). Renders a progress bar with `role="progressbar"` and a dotmatrix percentage.
- `showCursor` — trail a `StreamingCursor` after the text. Defaults to `true`.
- `variant` — `default | muted | quiet`. `size` — `sm | md | lg`.
- Standard div props are forwarded to the root element.

## Accessibility

The bubble is a polite live region, so growth is announced without focus jumps; the status dot is decorative and its label carries the meaning. Partial text is real text (only the newest words carry the entrance animation), so screen readers always read the full snapshot. The pulse and word stagger settle under `prefers-reduced-motion` (`data-motion` reports the state).

## Motion

New words mount with a short rise-and-settle (`s02-item-in`, 240ms `--ease-snappy`) while already-received words keep their nodes and never replay; the status label crossfades when it changes, the caret breathes, and the progress fill tweens its width (300ms `--ease-smooth`) with a tabular percentage.

## When to use

- A stream paused mid-message, a dropped connection with a buffered tail, or a long generation still in flight.
- Showing exactly what arrived before a retry completes the message.

## When not to use

- For a healthy live stream you chunk yourself — render the growing text directly and trail `StreamingCursor`.
- For loading placeholders with no content yet — use `MessageSkeleton`.
