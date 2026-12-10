# Agent monitor

One agent at work: ticking step timer, cost so far, finished tool calls and an approval prompt. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-monitor
```

## Usage

```tsx
import { AgentMonitor } from "@kumi/ui/agent-monitor"

export default function AgentMonitorDemo() {
  return (
    <AgentMonitor
      name="Coder"
      role="Implementation agent"
      currentStep="Applying the heartbeat patch to 3 files"
      currentTool="git apply"
      elapsedSeconds={74}
      costSoFar={0.42}
      tokensSoFar={21_340}
      finishedSteps={[
        { label: "Read relay.ts contract", tool: "read_file" },
        { label: "Drafted heartbeat patch", tool: "edit_file" },
        { label: "Typecheck passed", tool: "bun run typecheck" },
      ]}
      approvalTitle="Apply patch to 3 files"
      approvalDescription="Coder wants to write the heartbeat fix before running the test suite."
      command="git apply relay-heartbeat.patch --stat"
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

- The elapsed timer re-keys its digits every second and rolls them with a 250ms snappy tween (motion's `easeSnappy`, no spring physics); the live dot is the only continuous motion and only renders when `live` is true.
- The approval block is an inline reveal: `grid-template-rows: 0fr → 1fr` plus opacity driven by `data-open`, kept mounted for the exit tween and made `inert`/`aria-hidden` when closed.
- `prefers-reduced-motion` freezes the timer digits, drops the live dot and collapses the reveal to its end state.

## Color

- The awaiting-approval indicator is `--rx-amber` (attention) on the alert icon and the inset rail, always paired with the printed "Awaiting OK" and the approval title.
- Run status uses the shared status vocabulary (sky running, emerald done, rose failed) with its printed label.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-sequence`](#/docs/agent-sequence) — Agent sequence
- [`agent-state-machine`](#/docs/agent-state-machine) — Agent state machine
