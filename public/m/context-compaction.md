# Context compaction

Stacked context bar that folds older slices into a single summary, freeing tokens. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/context-compaction
```

## Usage

```tsx
import { ContextCompaction } from "@kumi/ui/context-compaction"

export default function ContextCompactionDemo() {
  return (
    <ContextCompaction
      limit={200000}
      compactableLabels={["Conversation", "Older turns"]}
      segments={[
        { label: "System", tokens: 8000 },
        { label: "Files", tokens: 36000 },
        { label: "Conversation", tokens: 68000 },
        { label: "Older turns", tokens: 34000 },
        { label: "Memory", tokens: 18000 },
        { label: "Tools", tokens: 36000 },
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

- [`context-map`](#/docs/context-map) — Context map
- [`rerank-list`](#/docs/rerank-list) — Rerank list
