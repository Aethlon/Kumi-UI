# Thinking state

Collapsible reasoning trace with elapsed clock and sources. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/thinking-state
```

## Usage

```tsx
import { ThinkingState } from "@/components/ui/thinking-state"

export default function ThinkingStateDemo() {
  return (
    <ThinkingState
      title="Reasoning across repository"
      elapsedSeconds={6}
      sources={["retry.ts", "otel-spans", "README.md"]}
      steps={[
        "Verified backoff jitter variance matches AWS specification.",
        "Traced duplicate Retry-After headers in eu-west ingress.",
        "Preparing minimal diff without changing public exports.",
      ]}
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

- [`writing-assistant`](#/docs/writing-assistant) — Writing assistant
- [`ai-answer`](#/docs/ai-answer) — AI answer
