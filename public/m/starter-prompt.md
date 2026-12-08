# Starter prompt

Suggested initial requests as tappable cards. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/starter-prompt
```

## Usage

```tsx
import { StarterPrompt, StarterPromptGroup } from "@kumi/ui/starter-prompt"

export default function StarterPromptDemo() {
  return (
    <StarterPromptGroup className="max-w-lg">
      <StarterPrompt
        title="Refactor settings"
        description="Consolidate panels using existing tokens"
        icon={<Gear weight="light" />}
      />
      <StarterPrompt
        title="Summarize runs"
        description="What changed in the last 24 hours"
        icon={<Pulse weight="light" />}
      />
      <StarterPrompt
        title="Chart throughput"
        description="Plot runs per minute as a line chart"
        icon={<ChartLine weight="light" />}
      />
      <StarterPrompt
        title="Draft a brief"
        description="Turn the findings into an operator note"
        icon={<Sparkle weight="light" />}
      />
    </StarterPromptGroup>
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

- [`conversation`](#/docs/conversation) — Conversation
- [`conversation-header`](#/docs/conversation-header) — Conversation header
