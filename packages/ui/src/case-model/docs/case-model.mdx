# Case model

Adaptive case plan with guarded stages and milestones. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/case-model
```

## Usage

```tsx
import { CaseModel } from "@/components/ui/case-model"

export default function CaseModelDemo() {
  return (
    <CaseModel
      stages={[
        {
          id: "triage",
          title: "Incident triage",
          milestone: "Root cause isolated",
          tasks: [
            { id: "c1", label: "Collect error spans", state: "done" },
            { id: "c2", label: "Confirm blast radius", state: "active" },
            { id: "c3", label: "Page on-call SRE", state: "guarded", discretionary: true },
          ],
        },
        {
          id: "remediate",
          title: "Remediation",
          milestone: "Canary verified",
          tasks: [
            { id: "c4", label: "Draft config patch", state: "active" },
            { id: "c5", label: "Rollback backup snapshot", state: "guarded", discretionary: true },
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

- Task toggles tween background, icon tone and badge state (`200ms`, `--ease-snappy`); the done check pops in and the active dot carries `--brand`.
- Stage cards cascade in at 60ms intervals (capped at 240ms).
- The example autoplays one task change every 2.8s, pauses on hover/focus, hands over on the first click, and never loops under `prefers-reduced-motion`.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`conflict-radar`](#/docs/conflict-radar) — Conflict radar
- [`decision-inbox`](#/docs/decision-inbox) — Decision inbox
