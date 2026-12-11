# Message Skeleton

Placeholder blocks for a single loading message — avatar, bubble lines, and a meta line that reserve the final layout.

## Installation

```bash
npx shadcn@latest add @kumi/message-skeleton
```

## Usage

```tsx
import { MessageSkeleton } from "@kumi/ui/message-skeleton"

<MessageSkeleton lines={2} align="end" />
```

## API

- `lines` — number of text lines in the bubble. Defaults to `2`.
- `align` — `start` (incoming) or `end` (outgoing). Defaults to `start`.
- `showAvatar` / `showMeta` — toggle the avatar block and meta line.
- `variant` — `default | quiet`. `size` — `sm | md | lg` spacing and line height.
- Standard div props are forwarded to the root element.

## Accessibility

The root is a polite status region labelled `Loading message` with `aria-busy="true"`; the blocks themselves are hidden from assistive tech. Shimmer motion is handled globally and collapses under `prefers-reduced-motion`, and the placeholder fades in on mount (instant end state under reduced motion) instead of popping.

The docs example autoplays loading (2 lines → 3 lines) → loaded → loading (1 line) every 2.6s with a printed `LOADING MESSAGE` / `LOADED` status word beside its indicator dot, pauses on hover/focus, hands over permanently on first interaction, and is static under `prefers-reduced-motion`.

## When to use

- A single message resolving, or as rows inside `ConversationSkeleton`.
- Reserving bubble height so the thread does not jump when content lands.

## When not to use

- For text that has partially arrived — use `PartialMessage`.
- For a whole thread loading — use `ConversationSkeleton`.
