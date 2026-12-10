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

- Choice cards tween background, text and shadow (`200ms`, `--ease-snappy`) with `active:scale-[0.98]`; the selected card pops a check and the resolution bar grows on mount.
- Conflict groups cascade in at 50ms intervals (capped at 250ms).
- The example resolves one conflict every 2.6s and clears the board, pauses on hover/focus, hands over on the first pick, and never loops under `prefers-reduced-motion`.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`decision-inbox`](#/docs/decision-inbox) — Decision inbox
- [`deep-research-progress`](#/docs/deep-research-progress) — Deep research progress
