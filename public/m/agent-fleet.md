# Agent fleet

Several agents side by side — select a card to expand its tree summary inline. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-fleet
```

## Usage

```tsx
import { AgentFleet } from "@kumi/ui/agent-fleet"

export default function AgentFleetDemo() {
  return (
    <AgentFleet
      title="Run #A013F · RELAY-0420"
      agents={[
        {
          name: "Orchestrator",
          role: "Plans and delegates",
          status: "running",
          subagents: 4,
          cost: "$0.42",
          duration: "06:18",
          steps: [
            { label: "Researcher", detail: "DONE", status: "complete" },
            { label: "Coder", detail: "STEP 3/5", status: "running" },
            { label: "Reviewer", detail: "QUEUED", status: "idle" },
          ],
        },
        {
          name: "Researcher",
          role: "Traces and runbooks",
          status: "complete",
          subagents: 2,
          cost: "$0.18",
          duration: "02:41",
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

- Selecting a lead stages its branch cards in; the panel fades out before unmount, and status pills pop on change.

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

- [`agent-findings`](#/docs/agent-findings) — Agent findings
- [`run-history`](#/docs/run-history) — Run history
