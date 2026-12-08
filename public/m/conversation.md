# Conversation

Chat shell: header, scrolling thread and composer slots. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/conversation
```

## Usage

```tsx
import { Conversation } from "@kumi/ui/conversation"

export default function ConversationDemo() {
  return (
    <div className="h-80 w-full max-w-lg overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]">
      <Conversation
        header={
          <ConversationHeader
            title="Agent session"
            subtitle="DeepSeek · 12 messages"
            badge={<Badge className="bg-brand/10 font-dotmatrix text-brand">LIVE</Badge>}
          />
        }
        composer={<PromptComposer placeholder="Reply to the agent…" />}
      >
        <BubbleGroup>
          <Bubble align="start"><BubbleContent>Refactor the settings page using existing tokens.</BubbleContent></Bubble>
          <Bubble align="end"><BubbleContent>Done — panels consolidated into one shell.</BubbleContent></Bubble>
        </BubbleGroup>
      </Conversation>
    </div>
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

## Related

- [`conversation-header`](#/docs/conversation-header) — Conversation header
- [`conversation-list`](#/docs/conversation-list) — Conversation list
