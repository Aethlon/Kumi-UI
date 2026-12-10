# Agent flame graph

Multi-agent call stack as depth-coloured bars, switchable between time, tokens and cost. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-flame-graph
```

## Usage

```tsx
import { AgentFlameGraph } from "@kumi/ui/agent-flame-graph"

export default function AgentFlameGraphDemo() {
  return (
    <AgentFlameGraph
      title="Run #A013F — call stack"
      totalDurationMs={186_000}
      totalTokens={48_210}
      totalCost={0.93}
      rows={[
        { label: "Orchestrator · plan & dispatch", start: 0, duration: 1, depth: 0, elapsedMs: 186_000, tokens: 8_210, cost: 0.21 },
        { label: "Researcher · retrieve context", start: 0.02, duration: 0.34, depth: 1, elapsedMs: 63_240, tokens: 12_480, cost: 0.18 },
        { label: "vector.search · 128 chunks", start: 0.04, duration: 0.18, depth: 2, elapsedMs: 33_480, tokens: 5_120, cost: 0.06 },
        { label: "fetch_telemetry · RELAY-0420", start: 0.24, duration: 0.09, depth: 2, elapsedMs: 16_740, tokens: 2_140, cost: 0.03, inline: true, inlines: 3 },
        { label: "Coder · implement patch", start: 0.38, duration: 0.42, depth: 1, elapsedMs: 78_120, tokens: 18_930, cost: 0.34 },
        { label: "edit · relay.ts heartbeat", start: 0.44, duration: 0.26, depth: 2, elapsedMs: 48_360, tokens: 9_640, cost: 0.17 },
        { label: "bun test · relay.test.ts", start: 0.72, duration: 0.06, depth: 2, elapsedMs: 11_160, tokens: 1_830, cost: 0.02, inline: true },
        { label: "Reviewer · check diff", start: 0.82, duration: 0.16, depth: 1, elapsedMs: 29_760, tokens: 5_910, cost: 0.11 },
        { label: "inline-diff · PR #412", start: 0.86, duration: 0.08, depth: 2, elapsedMs: 14_880, tokens: 2_410, cost: 0.04, inlines: 2 },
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

- Run state is written out in text (running, paused, blocked, done) — never color alone.
- Approve / deny actions are real buttons reachable with Tab and operable with Enter or Space.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach decision actions (approve, deny, undo).

## Motion

- Bars grow from zero once on mount with a ≤300ms stagger; switching Time/Tokens/Cost pops the header total.

- State morphs (pending → approved, running → complete) fade and shift a few pixels with ease-smooth.
- Spinners and breathing dots are the only continuous motion, and they stop when the state settles.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-lanes`](#/docs/agent-lanes) — Agent lanes
- [`agent-monitor`](#/docs/agent-monitor) — Agent monitor
