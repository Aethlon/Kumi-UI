# Thread list

Nested reply threads with indent guides and expandable replies.

## Installation

```bash
npx shadcn@latest add @kumi/thread-list
```

## Usage

```tsx
import { ThreadList } from "@kumi/ui/thread-list"

<ThreadList
  threads={[
    {
      id: "launch-window",
      author: "Maya Chen",
      text: "Ship the 0.2.0 build tonight.",
      time: "09:41",
      replies: [{ author: "Jonas Berg", text: "Build is green.", time: "09:44" }],
    },
  ]}
/>
```

## API

- `threads` — `{ id, author, text, time, replies? }[]`; replies are `{ author, text, time }`.
- `expandedIds` / `defaultExpandedIds` — controlled or initial expanded thread ids. Uncontrolled defaults to the first thread with replies.
- `onExpandedChange` — fired with the next expanded id list.
- `ThreadListItem` — single thread row with its own `expanded` / `defaultExpanded` / `onToggle`.
- Standard div props are forwarded where the component renders a native element.

## Accessibility

- The reply toggle is a native button (`aria-expanded`, `aria-controls`) at least 44px tall, with visible focus and press states — no hover-only affordance.
- Collapsed replies are `inert`: they stay mounted for the exit tween but leave the tab order and accessibility tree immediately.
- Times render in dotmatrix type; avatars are decorative initials (`aria-hidden`) beside the printed author name.

## Motion

- Replies reveal with `grid-template-rows: 0fr → 1fr` plus opacity over `--duration-layout` `--ease-smooth`, and each reply fades/slides in with a 40ms stagger. Collapse runs the same grid back down.
- The caret rotates over 200ms `--ease-snappy`.
- Under `prefers-reduced-motion` every transition collapses to the end state. The living example cycles the expanded thread every 2.6s, pauses on hover/focus, hands over on interaction, and stays static under reduced motion.
