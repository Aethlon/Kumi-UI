# Rewind branches

Git graph of a run: rewind a checkpoint and fork a new attempt while the old future fades dashed. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/rewind-branches
```

## Usage

```tsx
import { RewindBranches } from "@kumi/ui/rewind-branches"

export default function RewindBranchesDemo() {
  return (
    <RewindBranches
      checkpoints={[
        { id: "cp1", label: "Plan approved", time: "00:01:12" },
        { id: "cp2", label: "Token rotation patched", time: "00:04:48", active: true },
        { id: "cp3", label: "Auth tests green", time: "00:07:20" },
        { id: "cp4", label: "Deploy requested", time: "00:09:02" },
      ]}
      newAttempt={["Retry with narrower scope", "Re-run auth tests"]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checkpoints` | `RewindCheckpoint[]` | — | Main-lane history (`id`, `label`, `time`, `active`) |
| `newAttempt` | `string[]` | retry + verify labels | Steps drawn on the forked brand lane |
| `branchLabel` | `string` | `"New attempt"` | Caption under each forked step |
| `activeId` / `defaultActiveId` | `string` | flagged / last | Controlled or initial rewind point |
| `onSelect` | `(id: string) => void` | — | Fires when a checkpoint is selected |
| `title` | `string` | `"Rewind & branch"` | Heading |
| `className` | `string` | — | Additional classes merged onto the root |

## Accessibility

- Every checkpoint is a keyboard-operable `role="button"` with `aria-pressed`, `aria-label` and Enter/Space activation.
- Active, future and past checkpoints are distinguished by text, dashes and opacity, never color alone.
- Node focus draws a visible ring on the hit target; it is never removed.
- The graph's `role="group"` label summarizes checkpoint count and the current rewind point.

## Motion

- Selecting a checkpoint redraws the fork path with a `pathLength` eased tween and cascades the new-attempt nodes in.
- Node fill/stroke and the HEAD readout tween at 200ms with `--ease-snappy`; nodes keep hover, focus and press states.
- prefers-reduced-motion is honoured: path draws and reveals render their end state immediately.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-board`](#/docs/agent-board) — Agent board
- [`agent-inbox`](#/docs/agent-inbox) — Agent inbox
