# Model router

Gateway traffic split across models with travelling streaks; Cost, Balanced and Quality profiles recompute the shares. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/model-router
```

## Usage

```tsx
import { ModelRouter } from "@kumi/ui/model-router"

export default function ModelRouterDemo() {
  return (
    <ModelRouter
      title="Gateway routing"
      models={[
        { name: "Mini", share: 0.48, price: "$0.15 / 1M" },
        { name: "Standard", share: 0.34, price: "$1.25 / 1M" },
        { name: "Pro", share: 0.18, price: "$3.75 / 1M" },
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

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`model-usage`](#/docs/model-usage) — Model usage
- [`memory-graph`](#/docs/memory-graph) — Memory graph
