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

- `title` / `description` — card heading and supporting line.
- `icon` — optional leading glyph (rendered inside an `aria-hidden` tile).
- `onClick` — fires when the card is activated.
- `disabled` — disables the card (`data-disabled`) with an explicit dimmed state.
- `aria-label` — forwarded to the underlying button.
- `className` — string. Additional classes merged onto the root element.

## Accessibility

- Cards are native buttons (at least 44px tall) with a visible focus ring; hover, focus and press states share the same eased accent shift, so nothing is hover-only.
- The icon tile is `aria-hidden` decoration; the title carries the accessible name.
- Keyboard: `Tab` moves between cards, `Enter`/`Space` activates the focused card.

## Motion

- Hover/focus lift and press (`active:scale-[0.985]`) tween background and transform over 200ms `--ease-snappy`; reduced motion removes the lift and transition, leaving the static card.
- The living example advances the suggested card on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.
- Transitions are eased tweens only — never spring physics.

## When to use

- Chat threads between people and agents.
- Compose Message + Bubble + actions instead of hand-rolling rows.

## When not to use

- For system-to-user notices that are not part of the thread — use Banner.

## Related

- [`conversation`](#/docs/conversation) — Conversation
- [`conversation-header`](#/docs/conversation-header) — Conversation header
