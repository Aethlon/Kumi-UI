# Message

Structured message row with avatar, header, content and footer. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/message
```

## Usage

```tsx
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "@kumi/ui/message"

export default function MessageDemo() {
  return (
    <MessageGroup className="max-w-md">
      <Message>
        <MessageAvatar>AM</MessageAvatar>
        <MessageContent>
          <MessageHeader>Assistant · 08:41</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>
              Vector search returned 128 chunks. Scoring relevance now.
            </BubbleContent>
          </Bubble>
          <MessageFooter>1.2s</MessageFooter>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageAvatar>JK</MessageAvatar>
        <MessageContent>
          <MessageHeader>Operator · 08:42</MessageHeader>
          <Bubble align="end">
            <BubbleContent>Ship the top 10 to the console.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- New messages should be announced politely (aria-live) without stealing focus.
- Avatars are aria-hidden decoration when the sender name is already text.
- Keyboard: `Tab` — Move between messages and their actions.

## Motion

- Messages enter with a short fade-up stagger; streaming text reveals incrementally with a live cursor.
- Scroll management animates to the newest message and respects reduced-motion settings.
- Transitions are eased tweens only — never spring physics.

## When to use

- Chat threads between people and agents.
- Compose Message + Bubble + actions instead of hand-rolling rows.

## When not to use

- For system-to-user notices that are not part of the thread — use Banner.

## Micro-interactions

- Optional long press: pass `onLongPress` and holding the row for 500ms (8px tolerance) fires it, with a brand progress hairline filling along the bottom edge and a subtle tint while `data-pressing` is set. Motion drift, pointer cancel/leave, or Escape cancels; the click after a committed hold is swallowed so the row does not also activate.
- Long press is a shortcut only: keep a visible menu/button doing the same job. While such a row is focused, `Shift+F10` / the ContextMenu key fire the same callback, and `longPressLabel` adds a screen-reader hint. Never delete directly on release — reveal actions or enter selection instead.
- Rows stay safe at 390px with `min-w-0` wrapping; under reduced motion the progress completes instantly with the same end state.
- A focusable (long-press) row carries a visible `focus-visible:ring-3` ring; the header and avatar hover tints each have a `group-focus-within` equivalent, so no state is hover-only.

## Related

- [`message-scroller`](#/docs/message-scroller) — Message scroller
- [`streaming-text`](#/docs/streaming-text) — Streaming text
