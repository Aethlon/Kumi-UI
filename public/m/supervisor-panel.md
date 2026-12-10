# Supervisor panel

Oversight summary for a fleet: worker counts, a telemetry strip, and the pending-approvals queue with approve/reject actions.

## Installation

```bash
npx shadcn@latest add @kumi/supervisor-panel
```

## Usage

```tsx
import { SupervisorPanel } from "@kumi/ui/supervisor-panel"

export default function Demo() {
  return (
    <SupervisorPanel
      workers={[{ id: "b1", name: "Builder", status: "running", task: "settings.tsx" }]}
      approvals={[{ id: "a1", title: "Deploy preview to staging", requester: "Builder" }]}
      onApprove={(approval) => approve(approval.id)}
      onReject={(approval) => reject(approval.id)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | `string` | `"Supervisor"` / `"Oversight · fleet"` | Header copy |
| `workers` | `SupervisorWorker[]` | `[]` | Compact worker rows plus telemetry counts |
| `approvals` | `SupervisorApproval[]` | `[]` | Pending approval queue |
| `onApprove` / `onReject` | `(approval) => void` | — | Decision callbacks; omit both for built-in dismissal |
| `onSelectWorker` | `(worker) => void` | — | Makes worker rows buttons |
| `onReviewApprovals` | `() => void` | — | Shows the "Review all" footer while approvals pend |
| `variant` | `default \| quiet` | `default` | Card surface or borderless |

## Accessibility

- Approve/Reject are real buttons with per-item labels; counts are text, not colour alone.
- The header pill announces "N to review" while approvals wait.
- Rows keep visible focus rings and eased `--ease-snappy` transitions that stop under reduced motion.

## Motion

- Decided approval rows keep their presence until the exit tween finishes: the row collapses (`grid-template-rows 1fr → 0fr`) and fades over 200ms before unmount, then the caught-up state pops in.
- Counts roll on change and the status pill replays a short entrance; worker rows stagger once on mount.
- Buttons keep a 44px touch target on small screens; `prefers-reduced-motion` collapses all tweens.

## When to use

- A supervisor's home surface: fleet health plus the decisions only a human can make.

## When not to use

- Deciding a single approval in isolation — use `approval-card` / `approval-queue`.

## Related

- [`worker-panel`](#/docs/worker-panel) — Worker panel
- [`approval-queue`](#/docs/approval-queue) — Approval queue
