# Streaming Code

Chunked code reveal for agent answers — code types in with a trailing caret, under a language header with copy.

## Installation

```bash
npx shadcn@latest add @kumi/streaming-code
```

## Usage

```tsx
import { StreamingCode } from "@kumi/ui/streaming-code"

<StreamingCode code={"const answer = 42\nconsole.log(answer)"} language="typescript" />
```

## API

- `code` — complete string to reveal. Changing it replays the reveal from the first character.
- `language` — header label, rendered in dotmatrix uppercase. Defaults to `code`.
- `speed` / `chunk` — reveal pacing forwarded to `StreamingText` (ms per tick, characters per tick).
- `showHeader` / `showCopy` — toggle the header bar and its copy button.
- `onCopy` — called after a copy attempt; `onComplete` — called once when the reveal finishes.
- `variant` — `default | quiet`. `size` — `sm | md` code type size.
- Standard div props are forwarded to the root element.

## Accessibility

The code well is `aria-busy` until the reveal settles, and a polite status region announces the handoff ("typescript code complete"). `StreamingText` keeps the full code in a screen-reader-only node, so assistive tech gets the complete snippet immediately. Under `prefers-reduced-motion` the whole snippet renders at once and `onComplete` fires straight away. Long lines scroll inside the well at 390px, and the reserved line height means streamed lines never push content below them.

## Motion

The language label settles with a short keyed fade, the header dot breathes while code is still arriving and parks once complete, and the copy glyph crossfades into a popping check. Every loop is a CSS `motion-reduce` candidate, so reduced motion keeps the final state without any JavaScript branch.

## When to use

- Agent-generated code, commands, and config in a chat answer.
- Short snippets (under roughly 40 lines) where pacing sells liveness.

## When not to use

- True token streams you append to yourself — feed growing chunks to a controlled `pre` instead, since changing `code` restarts the reveal.
- Editable code — use a code editor surface.
