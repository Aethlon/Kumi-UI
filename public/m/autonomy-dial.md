# Autonomy dial

Careful / Balanced / Hands-off gauge — actions glide between running on its own and asking you first. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/autonomy-dial
```

## Usage

```tsx
import { AutonomyDial } from "@kumi/ui/autonomy-dial"

export default function AutonomyDialDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <AutonomyDial defaultValue="balanced" />
      <AutonomyDial defaultValue="hands-off" />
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

- The arc fill and needle tween over `--duration-layout` with `--ease-smooth`; tick marks transition their stroke and the active stop dot scales up.
- Action lists enter and exit item by item (`AnimatePresence`, 350 ms smooth), skipped under `useReducedMotion`.
- The stops are a keyboard radiogroup (arrows, Home/End) with 44px touch targets, press feedback and focus-visible rings.
- Autonomous actions carry brand, actions that need you carry amber; both headings are printed.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`run-transit`](#/docs/run-transit) — Run transit
- [`agent-workbench`](#/docs/agent-workbench) — Agent workbench
