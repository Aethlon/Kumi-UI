# Conflict radar

Concurrent branch conflict resolver with merge gate. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/conflict-radar
```

## Usage

```tsx
import { ConflictRadar } from "@/components/ui/conflict-radar"

export default function ConflictRadarDemo() {
  return (
    <ConflictRadar
      conflicts={[
        {
          file: "checkout/retry.ts",
          choices: [
            { agent: "Patcher", summary: "Cap exponential backoff at 5000 ms with full jitter." },
            { agent: "Perf", summary: "Use fixed 800 ms window + token-bucket limiter." },
          ],
        },
        {
          file: "tests/retry.test.ts",
          choices: [
            { agent: "Patcher", summary: "Assert jitter bounds across 10 simulated 503 drops." },
            { agent: "Perf", summary: "Benchmark throughput under 50 concurrent streams." },
          ],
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

- Run state is written out in text (running, paused, blocked, done) — never color alone.
- Approve / deny actions are real buttons reachable with Tab and operable with Enter or Space.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach decision actions (approve, deny, undo).

## Motion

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

- [`decision-inbox`](#/docs/decision-inbox) — Decision inbox
- [`deep-research-progress`](#/docs/deep-research-progress) — Deep research progress
