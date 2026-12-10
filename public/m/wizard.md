# Wizard

Multi-step flow with render-prop step content. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/wizard
```

## Usage

```tsx
import { Wizard } from "@kumi/ui/wizard"

export default function WizardDemo() {
  return (
    <Wizard
      steps={[
        { title: "Workspace", description: "Name and region" },
        { title: "Relay", description: "Connect a relay" },
        { title: "Review", description: "Check and launch" },
      ]}
    >
      {(step) => (
        <div className="grid gap-2">
          <p className="text-sm font-normal text-muted-foreground">{BODIES[step]}</p>
          <p className="font-dotmatrix text-xs text-muted-foreground">STEP {step + 1} OF 3</p>
        </div>
      )}
    </Wizard>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `{ title: string; description?: string }[]` | — | Step list rendered in the progress header |
| `step` | `number` | — | Controlled active step |
| `defaultStep` | `number` | `0` | Initial step when uncontrolled |
| `onStepChange` | `(step: number) => void` | — | Fired by Back/Next |
| `onComplete` | `() => void` | — | Fired by Finish on the last step |
| `children` | `(step: number) => ReactNode` | — | Render prop for the active step body |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- The step list is an ordered list with `aria-current="step"` on the active item and the step counter restated in text.
- Back/Next/Finish are native buttons with visible focus rings and disabled Back on the first step.
- Step titles truncate instead of overflowing at 390px.

## Motion

- The step panel swaps with a keyed 240ms item-in tween (fade + 3px rise), never an instant swap.
- Completed dots pop their check in, the active dot gains a soft ring, connectors fade from border to brand, and the step counter rolls on change.
- Buttons keep 44px touch targets below `sm`; all tweens collapse under `prefers-reduced-motion`.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`review-center`](#/docs/review-center) — Review center
- [`response-stream`](#/docs/response-stream) — Response stream
