# Progress tracker

Onboarding checklist with progress bar and auto-play. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/progress-tracker
```

## Usage

```tsx
import { ProgressTracker } from "@/components/ui/progress-tracker"

export default function ProgressTrackerDemo() {
  return (
    <ProgressTracker
      steps={[
        { id: "1", label: "Connect repository", detail: "Aethlon/components linked" },
        { id: "2", label: "Index design tokens", detail: "42 variables verified" },
        { id: "3", label: "Enable sandbox runner", detail: "Configure isolated container" },
        { id: "4", label: "Invite reviewers", detail: "Set required approval count" },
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

- [`run-window`](#/docs/run-window) — Run window
- [`running-now`](#/docs/running-now) — Running now
