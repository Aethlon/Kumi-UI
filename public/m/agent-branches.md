# Agent branches

Fork and join lanes for parallel sub-agents. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-branches
```

## Usage

```tsx
import { AgentBranches } from "@/components/ui/agent-branches"

export default function AgentBranchesDemo() {
  return (
    <AgentBranches
      title="Run #A013F · fork / join"
      lanes={[
        {
          id: "lead",
          agent: "Orchestrator",
          nodes: [
            { id: "n1", label: "Plan", status: "done", duration: "1.2s", detail: "Split repository audit into 3 parallel shards" },
            { id: "n2", label: "Dispatch", status: "done", duration: "0.4s", detail: "Spawned Researcher and Patcher branches" },
            { id: "n3", label: "Waiting join", status: "waiting", detail: "Holding merge until Patcher passes checks" },
            { id: "n4", label: "Publish", status: "waiting", detail: "Final diff review & release tag" },
          ],
        },
        {
          id: "res",
          agent: "Researcher",
          forkAfter: 1,
          rejoinsAt: 3,
          nodes: [
            { id: "r1", label: "Trace", status: "done", duration: "3.1s", detail: "Scanned 148 trace spans across eu-west" },
            { id: "r2", label: "Summary", status: "done", duration: "1.9s", detail: "Committed root-cause note to shared memory" },
          ],
        },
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

- Lanes fade in once on mount with a 90ms stagger (≤ 300ms total); the graph never loops while idle.
- Node selection tweens the dot radius, stroke and opacity over 200ms, and the detail panel pops in per selection.
- Nodes have a padded 44px hit area, a visible keyboard outline, and the graph scrolls inside its own rail at 390px.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-graph`](#/docs/agent-graph) — Agent graph
- [`agent-handoff`](#/docs/agent-handoff) — Agent handoff
