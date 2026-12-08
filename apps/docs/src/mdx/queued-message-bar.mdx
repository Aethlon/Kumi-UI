# Queued message bar

Sends waiting above the composer, with remove and send-now. Composer components form the prompt-input surface and its slots.

## Installation

```bash
npx shadcn@latest add @kumi/queued-message-bar
```

## Usage

```tsx
import { QueuedMessageBar, type QueuedMessage } from "@kumi/ui/queued-message-bar"

export default function QueuedMessageBarDemo() {
  const [items, setItems] = useState<QueuedMessage[]>(SEED)
  const [text, setText] = useState("")

  function queue() {
    const trimmed = text.trim()
    if (!trimmed) return
    setItems((current) => [
      ...current,
      { id: `${Date.now()}`, text: trimmed },
    ])
    setText("")
  }

  return (
    <div className="grid w-full max-w-lg gap-2">
      <QueuedMessageBar
        items={items}
        onRemove={(id) =>
          setItems((current) => current.filter((item) => item.id !== id))
        }
        onSendNow={(id) =>
          setItems((current) => current.filter((item) => item.id !== id))
        }
      />
    // …
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- The textarea carries an aria-label; send state is disabled (not just dimmed) when empty.
- Focus-within lifts the whole surface so keyboard users can see where they are.
- Keyboard: `Enter` — Send the prompt; `Shift+Enter` — Insert a newline.

## Motion

- The surface lifts its shadow on focus-within (200ms, ease-smooth); the textarea auto-grows to its content.
- Send / stop states cross-fade in the same control — the bar never changes size.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Prompt input is a system: tray, modes, model and send state.
- Keep the bar under ~72px tall on mobile.

## When not to use

- For plain comments between people — a simple textarea is enough.

## Related

- [`draft-indicator`](#/docs/draft-indicator) — Draft indicator
- [`voice-input`](#/docs/voice-input) — Voice input
