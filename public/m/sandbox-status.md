# Sandbox status

Environment health: CPU, memory and disk meters with restart. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/sandbox-status
```

## Usage

```tsx
import { SandboxStatus } from "@kumi/ui/sandbox-status"

export default function SandboxStatusDemo() {
  return (
    <div className="grid gap-3">
      <SandboxStatus
        name="Relay sandbox · us-east"
        status="running"
        cpu={38}
        memory={61}
        disk={72}
        uptime="2h 14m"
      />
      <SandboxStatus
        name="Relay sandbox · staging"
        status="paused"
        cpu={4}
        memory={12}
        disk={58}
        uptime="19h 02m"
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

- [`retry-policy-card`](#/docs/retry-policy-card) — Retry policy
- [`agent-settings-panel`](#/docs/agent-settings-panel) — Agent settings
