# Agent Settings

Agent settings rows for model, temperature slider, max-step stepper and tool switches. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-settings
```

## Usage

```tsx
import { AgentSettings, type AgentSettingsValues } from "@/components/ui/agent-settings"

export default function AgentSettingsDemo() {
  const [values, setValues] = React.useState<AgentSettingsValues>({
    model: "auto",
    temperature: 0.4,
    maxSteps: 12,
    autoApproveTools: false,
    streaming: true,
  })
  const [saved, setSaved] = React.useState("none")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <AgentSettings
        value={values}
        onChange={setValues}
        onSave={(next) => setSaved(`${next.model}-${next.maxSteps}`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {values.model.toUpperCase()} · T {values.temperature.toFixed(1)} · {values.maxSteps} STEPS ·{" "}
        {values.autoApproveTools ? "AUTO-APPROVE ON" : "AUTO-APPROVE OFF"} · SAVED / {saved.toUpperCase()}
      </p>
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

- Model chips tween their well between selected and idle (200ms `--ease-snappy`) and press down to `scale(0.97)`; the header, temperature and step readouts re-key so each change fades in instead of snapping.
- The temperature slider and stepper keep native value updates; only the readout animates.
- `prefers-reduced-motion` collapses the readout fades and chip transitions to the end state.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-status`](#/docs/agent-status) — Agent Status
- [`agent-swarm`](#/docs/agent-swarm) — Agent Swarm
