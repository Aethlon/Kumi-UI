# Message List

The scrollable transcript: a polite log region that sticks to the newest message and offers a jump-to-latest button when the reader scrolls up.

## Installation

```bash
npx shadcn@latest add @kumi/message-list
```

## Usage

```tsx
import { MessageList } from "@kumi/ui/message-list"
import { UserMessage } from "@kumi/ui/user-message"

export default function Demo() {
  return (
    <MessageList variant="framed">
      <UserMessage>Ship the top 10 to the console.</UserMessage>
    </MessageList>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stickToBottom` | boolean | true | Pin to the newest message |
| `label` | string | "Messages" | Log region accessible name |
| `emptyLabel` | string | "No messages yet" | Empty-state text |
| `variant` | "default" | "framed" | "default" | Surface |
| `density` | "comfortable" | "compact" | "comfortable" | Gap between rows |
| `children` | ReactNode | — | Message rows |

## Accessibility

- Uses `role="log"` with `aria-relevant="additions"` so new turns announce politely without stealing focus.
- The scroll region is keyboard-focusable (`Tab`) with a visible focus ring.
- Smooth scrolling uses CSS `scroll-behavior` under `motion-safe`, so reduced-motion users get instant jumps.

## Interaction

- The root reports `data-pinned` (stuck to the newest message) and `data-count`. The scroll region contains overscroll and keeps its visible `focus-visible:ring-3` ring.
- The **Latest** pill stages in/out (fade + 8px settle, faster exit) as the pinned state changes instead of snapping; while staged out it is pointer-transparent and `inert` (unfocusable, removed from the accessibility tree), and it carries a 44px touch target while visible. The empty state fades in on mount.
- The docs example autoplays appending a message every 2.6s (then resets to one), pauses on hover/focus, hands over permanently on first interaction, and is static under `prefers-reduced-motion`.

## Do / Don't

- Give the list a fixed height (flex parent with `min-h-0`) so it scrolls instead of growing the page.
- Use `density="compact"` for dense agent logs.
- Use for any transcript that receives new turns.
- Don't set `stickToBottom={false}` for live rooms — readers will miss new messages without the jump button.
