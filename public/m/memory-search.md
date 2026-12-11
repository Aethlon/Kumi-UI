# Memory search

Semantic and lexical retrieval over stored memories. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/memory-search
```

## Usage

```tsx
import { MemorySearch } from "@kumi/ui/memory-search"

export default function MemorySearchDemo() {
  return (
    <MemorySearch
      memories={[
        { id: "1", text: "Operator prefers matte surfaces and teal for live state only.", type: "semantic", source: "PREFERENCES", updated: "2D AGO" },
        { id: "2", text: "RELAY-0420 restarts on Tuesdays at 03:00.", type: "procedural", source: "OPS RUNBOOK", updated: "1W AGO" },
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

- Typing is immediate: the result count announces through a polite live region and matching cards re-stage once with `s02-list-in` (≤300ms stagger) per query. The empty state fades in with `s02-dialog-in`.
- Query can be controlled (`query` / `onQueryChange`) or uncontrolled (`defaultQuery`). Forget actions keep their 44px targets from `memory-card`.
- The example autoplays the queries "matte" → "RELAY" → "" every 2.6s, pauses on hover/focus, hands over permanently on the first keystroke or pointer press, and stays static under `prefers-reduced-motion`.

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`retrieval-result`](#/docs/retrieval-result) — Retrieval result
- [`token-usage-chart`](#/docs/token-usage-chart) — Token usage chart
