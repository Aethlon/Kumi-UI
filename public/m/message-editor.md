# Message editor

Edit a sent prompt with save and cancel. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/message-editor
```

## Usage

```tsx
import { MessageEditor } from "@kumi/ui/message-editor"

export default function MessageEditorDemo() {
  const [text, setText] = useState("Make the settings page more minimal using our design system.")
  return (
    <div className="grid max-w-md gap-3">
      <MessageEditor initialValue={text} onSave={setText} onCancel={() => undefined} />
      <p className="font-dotmatrix text-xs text-muted-foreground">SAVED / {text.length} CHARS</p>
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

- [`typing-indicator`](#/docs/typing-indicator) — Typing indicator
- [`markdown-renderer`](#/docs/markdown-renderer) — Markdown renderer
