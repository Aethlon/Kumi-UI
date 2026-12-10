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

- The icon-only control always carries a stateful accessible name (`Send message` / `Stop generating`); the disabled state is a real `disabled` (plus `aria-disabled`) while idle.
- 44px touch target on phones; visible focus ring from the shared Button primitive.
- The two glyphs are `aria-hidden` layers, so the name never doubles.

## Motion

- Send and stop crossfade inside the same control (opacity + translate + scale, 200ms `--ease-smooth`) so the button never changes size.
- The control depresses to 0.98 on press and eases back; `prefers-reduced-motion` collapses both the crossfade and the press tween to their end states.
- The living example cycles send → stop → send every ~2.6s, pauses on hover or focus, and hands over permanently once you interact.

## When to use

- Prompt input is a system: tray, modes, model and send state.
- Keep the bar under ~72px tall on mobile.

## When not to use

- For plain comments between people — a simple textarea is enough.

## Related

- [`slash-command-menu`](#/docs/slash-command-menu) — Slash command menu
- [`mention-input`](#/docs/mention-input) — Mention input
