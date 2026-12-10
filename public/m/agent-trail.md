# Agent trail

Quiet dotted rail of run steps with a live expanded step and an approval pause. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-trail
```

## Usage

```tsx
import { AgentTrail } from "@kumi/ui/agent-trail"

export default function AgentTrailDemo() {
  return (
    <AgentTrail
      title="Run #A013F"
      steps={[
        { label: "Run compiled — playbook PB-09", status: "done", time: "08:41:32" },
        { label: "Researcher retrieved relay contracts", status: "done", time: "08:42:05" },
        {
          label: "Coder applying the heartbeat patch",
          status: "running",
          substeps: [
            { label: "Read relay.ts", status: "done" },
            { label: "Drafted edit — 3 files", status: "done" },
            { label: "Running bun test", status: "running" },
            { label: "Typecheck", status: "pending" },
          ],
        },
        { label: "Apply patch to main branch", status: "approval" },
        { label: "Reviewer checks the diff", status: "pending" },
        { label: "Run summary posted", status: "pending" },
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

- Steps cascade in once with a 50ms stagger (≤300ms total), and substeps stage in the same way as they appear.
- Status glyph colors tween in 200ms `--ease-snappy`; the approval hand is the only breathing element while it waits.
- `prefers-reduced-motion` renders the plain list immediately (`data-motion="reduced"` on the root) with no loss of content.

## Color

- Glyph hues carry the state and the state word is always printed: emerald for done, sky for running, amber for approval, muted for pending. Text stays foreground/muted.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-router`](#/docs/agent-router) — Agent router
- [`agent-workbench`](#/docs/agent-workbench) — Agent workbench
