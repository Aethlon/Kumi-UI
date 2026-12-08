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

- [`rewind-branches`](#/docs/rewind-branches) — Rewind branches
- [`agent-board`](#/docs/agent-board) — Agent board
