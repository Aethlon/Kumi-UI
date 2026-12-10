# Agent lanes

One timeline lane per agent with running, done and blocked spans against a now line. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-lanes
```

## Usage

```tsx
import { AgentLanes } from "@kumi/ui/agent-lanes"

export default function AgentLanesDemo() {
  return (
    <AgentLanes
      title="Run #A013F — live lanes"
      ruler={["0s", "30s", "1m", "1m 30s", "2m", "2m 30s", "now"]}
      agents={[
        {
          name: "Orchestrator",
          role: "Plans and delegates",
          events: [
            { start: 0, duration: 0.06, label: "Plan run", status: "done" },
            { start: 0.06, duration: 0.04, label: "Dispatch researcher", status: "done" },
            { start: 0.62, duration: 0.08, label: "Review coder output", status: "done" },
            { start: 0.82, duration: 0.18, label: "Await reviewer", status: "blocked" },
          ],
        },
        {
          name: "Researcher",
          role: "Repository analysis",
          events: [
            { start: 0.08, duration: 0.22, label: "Retrieve relay contracts", status: "done" },
            { start: 0.32, duration: 0.14, label: "Summarise findings", status: "done" },
          ],
        },
        {
    // …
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

- Segments sweep in from the left once (≤300ms stagger); selecting a segment replays its detail tween.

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

- [`agent-monitor`](#/docs/agent-monitor) — Agent monitor
- [`agent-sequence`](#/docs/agent-sequence) — Agent sequence
