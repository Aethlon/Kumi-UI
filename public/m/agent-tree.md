# Agent tree

Nested agents with status, cost and expandable branches. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-tree
```

## Usage

```tsx
import { AgentTree } from "@kumi/ui/agent-tree"

export default function AgentTreeDemo() {
  return (
    <AgentTree
      nodes={[
        {
          id: "orchestrator",
          name: "Orchestrator",
          role: "Plans and delegates the run",
          status: "running",
          cost: "$0.18",
          children: [
            {
              id: "explorer",
              name: "Explorer",
              role: "Repository analysis",
              status: "complete",
              cost: "$0.07",
              children: [
                { id: "search", name: "Search", role: "Finds affected files", status: "complete", cost: "$0.02" },
                { id: "reader", name: "Reader", role: "Summarises contracts", status: "complete", cost: "$0.03" },
              ],
            },
            {
              id: "builder",
              name: "Builder",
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

- Collapsing a branch animates the reveal (`grid-template-rows: 0fr → 1fr` plus opacity, `--duration-layout`, `--ease-smooth`) instead of unmounting it; collapsed children are `inert`, so keyboard focus never enters a hidden subtree.
- Child rows and the header counters enter once with a short staggered pop (`s02-list-in` / `s02-pop-in`, ≤ 300 ms) and never loop.
- Status changes tween the node card border/background and re-pop the status pill; the collapse caret rotates instead of swapping glyphs.
- Hover, focus and press states run on `--ease-snappy` (150–200 ms), with an `active:scale-95` press on the branch toggle.
- prefers-reduced-motion is honoured globally: the reveal collapses to its end state and every entrance is skipped.


## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-checkpoints`](#/docs/agent-checkpoints) — Agent checkpoints
- [`handoff-card`](#/docs/handoff-card) — Handoff card
