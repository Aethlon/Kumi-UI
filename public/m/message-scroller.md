# Message scroller

Scroll management for long threads with jump-to-end. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/message-scroller
```

## Usage

```tsx
import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "@kumi/ui/message-scroller"

export default function MessageScrollerDemo() {
  return (
    <MessageScrollerProvider>
      <MessageScroller className="h-64 rounded-xl bg-muted/20">
        <MessageScrollerViewport>
          <MessageScrollerContent className="gap-2 p-4">
            {EVENTS.map((event) => (
              <MessageScrollerItem key={event.id}>
                <div className="rounded-lg bg-card p-3 text-sm font-normal text-muted-foreground shadow-[var(--shadow-surface)]">
                  {event.text}
                </div>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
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

- The jump button stages on the primitive's `data-active` state only: fade + settle on the smooth token when the reader leaves the newest message, faster exit easing on the way out, and a 44px touch target. Reduced motion collapses the transition to the instant end state.
- Auto-scroll smooths only under `motion-safe`; transitions are eased tweens only — never spring physics.
- The docs example autoplays appending one event every 2.6s (resetting after eight), pauses on hover/focus, hands over permanently on first interaction including scroll/wheel, shows a printed `live / paused / held / static` word beside its dot, and is static under `prefers-reduced-motion`.

## When to use

- Chat threads between people and agents.
- Compose Message + Bubble + actions instead of hand-rolling rows.

## When not to use

- For system-to-user notices that are not part of the thread — use Banner.

## Related

- [`streaming-text`](#/docs/streaming-text) — Streaming text
- [`reasoning-summary`](#/docs/reasoning-summary) — Reasoning summary
