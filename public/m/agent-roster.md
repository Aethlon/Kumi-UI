# Agent roster

Fleet list with per-agent status and current task. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-roster
```

## Usage

```tsx
import { AgentRoster } from "@kumi/ui/agent-roster"

export default function AgentRosterDemo() {
  return (
    <div className="rounded-2xl bg-card p-2 shadow-[var(--shadow-card)]">
      <AgentRoster
        agents={[
          { name: "Orchestrator", role: "Task decomposition", status: "running", task: "3 / 5 steps" },
          { name: "Explorer", role: "Repository analysis", status: "complete" },
          { name: "Builder", role: "Implementation", status: "busy", task: "settings.tsx" },
          { name: "Reviewer", role: "Validation", status: "idle" },
        ]}
      />
    </div>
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

- Rows stagger in once (`s02-list-in`); the filter pill slides between tabs with a `layoutId` tween (200ms `--ease-snappy`) and filtered rows animate out before unmount through `AnimatePresence`.
- Selectable rows press with `active:scale-[0.995]` and tween their background; the trailing arrow slides in on selection instead of being hover-only.
- `prefers-reduced-motion` swaps the sliding pill for a static highlight, drops layout/exit tweens and renders every row immediately.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`approval-queue`](#/docs/approval-queue) — Approval queue
- [`wizard`](#/docs/wizard) — Wizard
