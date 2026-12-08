# Token flow

Sankey-style ribbons from inputs through models to outcomes, with hover highlighting. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/token-flow
```

## Usage

```tsx
import { TokenFlow } from "@kumi/ui/token-flow"

export default function TokenFlowDemo() {
  return (
    <TokenFlow
      inputs={[
        { label: "Chat prompts", value: 1_240_000 },
        { label: "Uploaded files", value: 486_000 },
        { label: "Tool results", value: 318_000 },
        { label: "Memory recall", value: 214_000 },
      ]}
      models={[
        { label: "Mini", value: 920_000 },
        { label: "Standard", value: 860_000 },
        { label: "Pro", value: 478_000 },
      ]}
      outcomes={[
        { label: "Answers", value: 1_540_000 },
        { label: "Tool calls", value: 402_000 },
        { label: "Drafts", value: 188_000 },
        { label: "Retries", value: 128_000 },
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

- [`token-forecast`](#/docs/token-forecast) — Token forecast
- [`memory-card`](#/docs/memory-card) — Memory card
