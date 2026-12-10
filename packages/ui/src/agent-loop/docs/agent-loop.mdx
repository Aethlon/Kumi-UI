# Agent loop

Multi-stage execution pipeline with counted loopback arcs. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-loop
```

## Usage

```tsx
import { AgentLoop } from "@/components/ui/agent-loop"

export default function AgentLoopDemo() {
  return (
    <AgentLoop
      stages={[
        { id: "plan", label: "Plan", agent: "Planner", status: "done", duration: "1.4s" },
        { id: "build", label: "Build", agent: "Coder", status: "done", duration: "9.2s" },
        { id: "qa", label: "QA", agent: "Tester", status: "done", duration: "4.6s" },
        { id: "review", label: "Review", agent: "Reviewer", status: "running", duration: "2.1s" },
        { id: "sec", label: "Security", agent: "Auditor", status: "pending" },
      ]}
      loops={[
        { from: "qa", to: "build", count: 2, reason: "Typecheck retry" },
        { from: "review", to: "build", count: 1, reason: "Edge-case fix" },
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

- Stage cards and loop arcs stagger in once on mount (`s02-list-in`, ≤300ms); nothing loops.
- Selecting a stage or simulating a loop re-keys the detail bar and iteration pill so they pop (`s02-pop-in`) instead of snapping.
- Stage cards press with `active:scale-[0.98]` and keep a visible focus ring; the stage rail scrolls inside itself (`overscroll-x-contain`).
- `prefers-reduced-motion` collapses every entrance and press state to its end state.

## Color

- Stage status dots carry the telemetry hues: `--rx-sky` (breathing) while running, `--rx-emerald` when done, muted when pending; each dot is paired with a screen-reader status word and the detail bar prints the pill.
- Loopback arcs are `--rx-amber` (retry/warning) and keep their printed reason and count.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-overlap-map`](#/docs/agent-overlap-map) — Agent overlap map
- [`agent-plan`](#/docs/agent-plan) — Agent plan
