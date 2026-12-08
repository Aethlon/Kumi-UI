# Rerank list

Retrieval results reordered by a reranker, with similarity and relevance meters and a prompt cutoff. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/rerank-list
```

## Usage

```tsx
import { RerankList } from "@kumi/ui/rerank-list"

export default function RerankListDemo() {
  return (
    <RerankList
      cutoff={3}
      items={[
        {
          id: "chunk-relay-heartbeat",
          similarity: 0.91,
          relevance: 0.62,
          text: "Relays send a heartbeat every 30 seconds while they are reachable on the local network.",
        },
        {
          id: "chunk-relay-offline",
          similarity: 0.44,
          relevance: 0.96,
          text: "Two consecutive missed heartbeats mark a relay offline and page the operator on call.",
        },
        {
          id: "chunk-relay-reconnect",
          similarity: 0.78,
          relevance: 0.88,
          text: "On reconnect the relay replays its last known state before accepting new commands.",
        },
        {
          id: "chunk-relay-logs",
    // …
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

- [`tool-access-map`](#/docs/tool-access-map) — Tool access map
- [`model-benchmark-card`](#/docs/model-benchmark-card) — Model benchmark card
