# Agent Config

Read-only configuration summary rows for model, temperature, steps, tools and budget. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-config
```

## Usage

```tsx
import { AgentConfig } from "@/components/ui/agent-config"

export default function AgentConfigDemo() {
  const [preset, setPreset] = React.useState<PresetName>("balanced")
  const active = PRESETS[preset]

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Config preset">
        {(Object.keys(PRESETS) as PresetName[]).map((name) => (
          <Button
            key={name}
            type="button"
            size="sm"
            variant={preset === name ? "default" : "secondary"}
            aria-pressed={preset === name}
            onClick={() => setPreset(name)}
          >
            {PRESETS[name].label}
          </Button>
        ))}
      </div>
      <AgentConfig
        model={active.model}
        temperature={active.temperature}
        maxSteps={active.maxSteps}
        tools={[...active.tools]}
        budget="$2.00 / RUN"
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

- [`agent-controls`](#/docs/agent-controls) — Agent Controls
- [`agent-fleet-item`](#/docs/agent-fleet-item) — Agent Fleet Item
