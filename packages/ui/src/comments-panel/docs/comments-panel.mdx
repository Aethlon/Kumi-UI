# Comments panel

Comment feed with All, Questions and Edits tabs, kind badges, resolve and a composer. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/comments-panel
```

## Usage

```tsx
import { CommentsPanel, type PanelComment } from "@kumi/ui/comments-panel"

export default function CommentsPanelDemo() {
  const [comments, setComments] = React.useState(INITIAL_COMMENTS)

  return (
    <CommentsPanel
      title="Review — pricing page"
      comments={comments}
      onResolve={(id) =>
        setComments((current) =>
          current.map((comment) =>
            comment.id === id ? { ...comment, resolved: true } : comment,
          ),
        )
      }
      onSubmit={(text) =>
        setComments((current) => [
          ...current,
          {
            id: `p-${current.length + 1}`,
            author: "You",
            text,
            time: "10:21",
            kind: "comment",
          },
        ])
      }
    />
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

- [`cited-answer`](#/docs/cited-answer) — Cited answer
- [`collaboration-stream`](#/docs/collaboration-stream) — Collaboration stream
