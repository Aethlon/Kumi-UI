# Decision pipeline

One request through a chain of typed model calls, each showing the value it extracted and its cost. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/decision-pipeline
```

## Usage

```tsx
import { DecisionPipeline } from "@kumi/ui/decision-pipeline"

export default function DecisionPipelineDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <DecisionPipeline
        request="Investigate the RELAY-0420 latency spike and patch the retry storm in checkout."
        steps={[
          { label: "Classify intent", status: "done", value: "latency_investigation", cost: "$0.004", tokens: 812 },
          { label: "Read traces", status: "done", value: "trace RELAY-0420 · 3 spans", cost: "$0.011", tokens: 2048 },
          { label: "Draft patch", status: "running", value: "checkout/retry.ts", cost: "$0.023", tokens: 1322 },
          { label: "Verify diff", status: "pending", value: "tests pending", cost: "—" },
          { label: "Reply", status: "pending", value: "summary pending", cost: "—" },
        ]}
      />
      <DecisionPipeline
        title="Completed run"
        request="Refund the duplicate charge on invoice INV-88 from run #A013F?"
        steps={[
          { label: "Match invoice", status: "done", value: "INV-88 · duplicate", cost: "$0.003", tokens: 640 },
          { label: "Check ledger", status: "done", value: "charged twice", cost: "$0.007", tokens: 1180 },
          { label: "Issue refund", status: "done", value: "refund queued", cost: "$0.005", tokens: 905 },
        ]}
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
- Connectors fill left-to-right, step cards stagger in, and the running/done/pending dots tween their tone while the progress rail tracks the done count.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`autonomy-dial`](#/docs/autonomy-dial) — Autonomy dial
- [`run-transit`](#/docs/run-transit) — Run transit
