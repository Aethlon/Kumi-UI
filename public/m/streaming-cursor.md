# Streaming Cursor

Standalone streaming caret for composing text — the same bar, block, underline, and dot shapes `StreamingText` trails while it reveals.

## Installation

```bash
npx shadcn@latest add @kumi/streaming-cursor
```

## Usage

```tsx
import { StreamingCursor } from "@kumi/ui/streaming-cursor"

<p>
  Drafting the reply
  <StreamingCursor className="ml-1" />
</p>
```

## API

- `cursor` — `bar | block | underline | dot`. Defaults to `bar`.
- `tone` — `brand | muted | foreground`. Defaults to `brand`.
- `size` — `sm | md | lg`, scales the caret with the surrounding text size.
- `active` — animate the caret with a breathe or blink tween. Defaults to `true`.
- `label` — accessible name; when set the caret renders as an image with that label, otherwise it is hidden from assistive tech.
- Standard span props are forwarded to the root element.

## Accessibility

Decoration by default (`aria-hidden`); pass `label` when the caret itself carries meaning. Animation stops under `prefers-reduced-motion`, leaving a static caret.

## When to use

- After partially streamed text you control yourself (token appends, typewriter effects).
- In a composing placeholder where `StreamingText` would restart on every chunk.

## When not to use

- For a full string you want revealed — use `StreamingText`, which manages its own caret.
