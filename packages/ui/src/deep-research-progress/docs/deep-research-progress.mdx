# Deep research progress

Linked discovered sources mapped to synthesizing report sections. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/deep-research-progress
```

## Usage

```tsx
import { DeepResearchProgress } from "@/components/ui/deep-research-progress"

export default function DeepResearchProgressDemo() {
  return (
    <DeepResearchProgress
      sources={[
        { id: "s1", title: "AWS backoff guidelines", host: "docs.aws" },
        { id: "s2", title: "Trace #A013F latency histogram", host: "otel.local" },
        { id: "s3", title: "PR #412 circuit breaker spec", host: "github" },
      ]}
      sections={[
        { id: "sec1", title: "1. Root cause timeline", status: "done", sourceIds: ["s2"] },
        { id: "sec2", title: "2. Jitter & cap tradeoff", status: "writing", sourceIds: ["s1", "s3"] },
        { id: "sec3", title: "3. Rollout verification plan", status: "pending", sourceIds: ["s2", "s3"] },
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

- State morphs (pending → approved, running → complete) fade and shift a few pixels with ease-smooth.
- Spinners and breathing dots are the only continuous motion, and they stop when the state settles.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Connector paths fade in staggered on mount, selecting a source dims uncited sections with an eased opacity tween, and status dots carry their semantic hue.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`delegate-board`](#/docs/delegate-board) — Delegate board
- [`fan-out-grid`](#/docs/fan-out-grid) — Fan-out grid
