# Run transit

An agent carrying a job like a flight: dashed route, progress bar with a riding marker and ETA. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/run-transit
```

## Usage

```tsx
import { RunTransit } from "@kumi/ui/run-transit"

export default function RunTransitDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <RunTransit
        origin={{ label: "Intake" }}
        destination={{ label: "Production" }}
        progress={0.62}
        eta={7}
      />
      <RunTransit
        origin={{ label: "Intake" }}
        destination={{ label: "Review" }}
        progress={0.35}
        eta="00:14:20"
        elapsed="00:09:05"
        delayed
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

- [`agent-workbench`](#/docs/agent-workbench) — Agent workbench
- [`approval-card`](#/docs/approval-card) — Approval card
