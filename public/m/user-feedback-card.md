# User feedback card

Star rating and comment capture with a recorded state and undo. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/user-feedback-card
```

## Usage

```tsx
import { UserFeedbackCard } from "@kumi/ui/user-feedback-card"

export default function UserFeedbackCardDemo() {
  return (
    <UserFeedbackCard
      prompt="How was the incident summary?"
      description="Your rating tunes the next draft — a line on what missed helps most."
    />
  )
}
```

## API

- `defaultRating` — number (0–5). Initial star rating when uncontrolled; submit stays disabled at 0.
- `defaultComment` — string. Initial comment text when uncontrolled.
- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Scores always show the number, not just a bar; meters expose their value as text.
- Trends pair color with an arrow or signed number so they read without color vision.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Move between panel controls.

## Motion

- Bars and meters animate width only, at the layout duration; values count or snap — never bounce.
- Live readouts update in place so the panel does not reflow while reading.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`fallback-chain`](#/docs/fallback-chain) — Fallback chain
- [`rate-limit-planner`](#/docs/rate-limit-planner) — Rate limit planner
