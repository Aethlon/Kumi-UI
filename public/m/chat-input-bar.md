# Chat Input Bar

The composer: attach button, matte input and a send button that enables only with non-empty text. Submits on Enter or click.

## Installation

```bash
npx shadcn@latest add @kumi/chat-input-bar
```

## Usage

```tsx
import { ChatInputBar } from "@kumi/ui/chat-input-bar"

export default function Demo() {
  return (
    <ChatInputBar
      placeholder="Message the room"
      onSubmit={(value) => console.log(value)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | string | uncontrolled | Controlled or initial text |
| `onValueChange` | (value: string) => void | — | Keystroke sync for controlled use |
| `onSubmit` | (value: string) => void | — | Trimmed text on send |
| `placeholder` | string | "Message" | Input placeholder |
| `showAttach` | boolean | true | Attach button visibility |
| `onAttach` | () => void | — | Attach button handler |
| `disabled` | boolean | — | Disables input, attach and send |

## Accessibility

- Send is a submit button: Enter sends, the button mirrors that with a disabled state for empty text.
- The container lifts its border on `focus-within`; the input and buttons keep their own focus rings.
- Labels are required: input `aria-label`, icon buttons labeled via `IconButton`.

## Do / Don't

- Use uncontrolled with `onSubmit` for most rooms; go controlled when you need drafts or mentions.
- Hide attach (`showAttach={false}`) in agent-only surfaces.
- Use inside `chat-footer` / `chat-room`.
- Don't wire send to click-only handlers — keep form submit so Enter works.
