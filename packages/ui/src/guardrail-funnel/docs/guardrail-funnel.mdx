# Guardrail funnel

Requests per guardrail stage, passed versus hatched blocked. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/guardrail-funnel
```

## Usage

```tsx
import { GuardrailFunnel } from "@kumi/ui/guardrail-funnel"

export default function GuardrailFunnelDemo() {
  return (
    <GuardrailFunnel
      stages={[
        { label: "Incoming prompts", incoming: 12480, blocked: 312 },
        { label: "Policy checks", incoming: 12168, blocked: 148 },
        { label: "PII scan", incoming: 12020, blocked: 86 },
        { label: "Output filter", incoming: 11934, blocked: 204 },
        { label: "Delivered", incoming: 11730, blocked: 0 },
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

## Motion & touch

- Stages stage in once with `s02-list-in` (≤300ms); funnel and passed/blocked segment widths tween 500ms `--ease-smooth` with a 60ms stagger capped at 240ms, collapsing under `prefers-reduced-motion`.
- `--brand` fills the passed segment and `--rx-rose` hatching marks blocked — always beside the printed "passed"/"blocked" counts, never colour alone.
- The example autoplays a calm 2.6s cycle through low/mid/high block-rate days, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`context-window`](#/docs/context-window) — Context window
- [`prompt-version-card`](#/docs/prompt-version-card) — Prompt version card
