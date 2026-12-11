# Typing indicator

Breathing dots with an agent-activity label. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/typing-indicator
```

## Usage

```tsx
import { TypingIndicator } from "@kumi/ui/typing-indicator"

export default function TypingIndicatorDemo() {
  return <TypingIndicator label="Builder is working" />
}
```

## API

- `label` — string (`"Agent is typing"`). Visible or sr-only activity text.
- `showLabel` — boolean (`true`). Hide the text visually while keeping it for screen readers.
- `avatar` — ReactNode. Avatar or status dot rendered before the dots.
- `paused` — boolean (`false`). Freezes the dot wave.
- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- New messages should be announced politely (aria-live) without stealing focus.
- Avatars are aria-hidden decoration when the sender name is already text.
- Keyboard: `Tab` — Move between messages and their actions.

## Motion

- The three dots run a staggered eased wave (1.15s, `--ease-smooth`, repeat delay) — a calm loop, not a flicker. The additive `paused` prop freezes the wave at a static opacity (`data-motion="paused"`).
- A changed `label` settles in with a short fade/rise on `--ease-smooth`; under `prefers-reduced-motion` both dots and label render statically with no loop.

## When to use

- Chat threads between people and agents.
- Compose Message + Bubble + actions instead of hand-rolling rows.

## When not to use

- For system-to-user notices that are not part of the thread — use Banner.

## Related

- [`markdown-renderer`](#/docs/markdown-renderer) — Markdown renderer
- [`ai-answer`](#/docs/ai-answer) — AI answer
