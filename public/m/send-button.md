# Send button

Send and stop-generation states in one control. Composer components form the prompt-input surface and its slots.

## Installation

```bash
npx shadcn@latest add @kumi/send-button
```

## Usage

```tsx
import { SendButton } from "@kumi/ui/send-button"

export default function SendButtonDemo() {
  const [streaming, setStreaming] = useState(false)
  return (
    <div className="flex items-center gap-3">
      <SendButton onSend={() => setStreaming(true)} />
      <SendButton state="stop" onStop={() => setStreaming(false)} />
      <span className="font-dotmatrix text-xs text-muted-foreground">
        {streaming ? "STREAMING" : "IDLE"}
      </span>
    </div>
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

- [`slash-command-menu`](#/docs/slash-command-menu) — Slash command menu
- [`mention-input`](#/docs/mention-input) — Mention input
