# Agent timing

Digital signal timing waveform across cooperating agents. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-timing
```

## Usage

```tsx
import { AgentTiming } from "@/components/ui/agent-timing"

export default function AgentTimingDemo() {
  return (
    <AgentTiming
      totalDuration={100}
      lanes={[
        {
          id: "orch",
          agent: "Orchestrator",
          segments: [
            { at: 0, state: "think" },
            { at: 18, state: "tool" },
            { at: 32, state: "idle" },
            { at: 78, state: "think" },
            { at: 92, state: "idle" },
          ],
        },
        {
          id: "patch",
          agent: "Patcher",
          segments: [
            { at: 0, state: "idle" },
            { at: 32, state: "think" },
            { at: 46, state: "tool" },
            { at: 78, state: "idle" },
          ],
        },
      ]}
      handoffs={[{ at: 32, from: "orch", to: "patch" }, { at: 78, from: "patch", to: "orch" }]}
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

- The waveform fades in once on mount with a ≤300ms stagger across lanes and handoff arrows. Scrubbing updates the cursor and telemetry immediately.
- `prefers-reduced-motion` skips the entrance and renders the final waveform.

## Accessibility

- The chart is a focusable `role="slider"` (`Scrub signal timing`) with `aria-valuenow` / `aria-valuetext`: arrow keys step, `Home` / `End` jump. Pointer hover is a convenience, never the only path.

## Color

- Signal kinds carry hues on dots and legends only: violet for tool calls, sky for thinking, muted for idle, with the words printed alongside. Handoff connectors use `--brand` as the live path.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`approval-gates`](#/docs/approval-gates) — Approval gates
- [`away-summary`](#/docs/away-summary) — Away summary
