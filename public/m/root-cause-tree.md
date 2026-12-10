# Root cause tree

Failure root with hypotheses checked, ruled out and confirmed on a brand path. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/root-cause-tree
```

## Usage

```tsx
import { RootCauseTree } from "@kumi/ui/root-cause-tree"

export default function RootCauseTreeDemo() {
  return (
    <RootCauseTree
      failure="New deploys failing health checks"
      hypotheses={[
        {
          label: "Bad build artefact",
          status: "ruled-out",
          detail: "Same artefact passes locally and in staging.",
        },
        {
          label: "Token endpoint returning 503",
          status: "confirmed",
          detail: "Auth service saturated after the refresh-token rotation; health checks time out before boot finishes.",
        },
        {
          label: "Migration holding a lock",
          status: "checking",
          detail: "Waiting on the database lock graph from the last two deploys.",
        },
        {
          label: "Load balancer misroute",
          status: "ruled-out",
          detail: "Traffic split matches the release manifest.",
        },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hypotheses` | `RootCauseHypothesis[]` | — | `label`, `status` (`checking` / `ruled-out` / `confirmed`) and optional `detail` |
| `failure` / `rootLabel` | `string` | `"Run failure"` | Root line at the top of the tree |
| `title` | `string` | `"Root cause"` | Heading and accessible name |
| `className` | `string` | — | Additional classes merged onto the root |

## Accessibility

- Each hypothesis prints its status as text (`CHECKING`, `RULED OUT`, `CONFIRMED`), never color alone.
- The confirmed path keeps the brand rail as reinforcement only; the footer names the cause in words.
- The spinner is decorative; the section carries a heading-derived accessible name.

## Motion

- Hypotheses cascade in on mount (30ms stagger, capped at 300ms) and the confirmed rail grows from the top.
- The confirmed check pops once, status tones tween at 200ms, and the cause readout pops when it changes.
- prefers-reduced-motion is honoured: spinners stop and every reveal renders its end state.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`rewind-branches`](#/docs/rewind-branches) — Rewind branches
- [`agent-board`](#/docs/agent-board) — Agent board
