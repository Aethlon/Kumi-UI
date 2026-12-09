# Judge bracket

Head-to-head LLM judge bracket with side-by-side comparison. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/judge-bracket
```

## Usage

```tsx
import { JudgeBracket } from "@/components/ui/judge-bracket"

export default function JudgeBracketDemo() {
  return (
    <JudgeBracket
      matches={[
        {
          id: "m1",
          round: "Semifinal 1",
          candidateA: { name: "Draft A · concise", score: 9.2, excerpt: "Caps retries at 5 with jitter and early bailout on 4xx." },
          candidateB: { name: "Draft B · verbose", score: 7.8, excerpt: "Retries every non-200 status across 12 linear attempts." },
          winner: "A",
          reason: "Draft A avoids retry storms on client 4xx responses while keeping idempotency intact.",
        },
        {
          id: "m2",
          round: "Semifinal 2",
          candidateA: { name: "Draft C · strict", score: 8.6, excerpt: "Guards malformed header payloads before circuit breaker opens." },
          candidateB: { name: "Draft D · fallback", score: 8.1, excerpt: "Logs timeout warnings without bounding queue depth." },
          winner: "A",
          reason: "Draft C validates boundary inputs earlier in the middleware chain.",
        },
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

- [`latency-range`](#/docs/latency-range) — Latency range
- [`parallel-attempts`](#/docs/parallel-attempts) — Parallel attempts
