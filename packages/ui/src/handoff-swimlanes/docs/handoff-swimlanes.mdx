# Handoff swimlanes

Horizontal swimlanes with handoffs and inline approval gates. Connectors are orthogonal and scroll inside the board, so long chains never widen the page.

## Installation

```bash
npx shadcn@latest add @kumi/handoff-swimlanes
```

## Usage

```tsx
import { HandoffSwimlanes } from "@kumi/ui/handoff-swimlanes"

<HandoffSwimlanes
  lanes={["Operator", "Orchestrator", "Patcher", "Shell"]}
  steps={[
    { id: "s1", lane: "Operator", label: "Prompt run", col: 0, nextIds: ["s2"] },
    { id: "s2", lane: "Orchestrator", label: "Plan DAG", col: 1, nextIds: ["s3"] },
    { id: "s3", lane: "Patcher", label: "Edit retry.ts", col: 2, nextIds: ["s4"] },
    { id: "s4", lane: "Operator", label: "Prod gate", col: 3, kind: "approval", nextIds: ["s5"] },
    { id: "s5", lane: "Shell", label: "Deploy canary", col: 4 },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lanes` | `string[]` | - | Lane labels, top to bottom |
| `steps` | `SwimlaneStep[]` | - | `id`, `lane`, `label`, optional `col`, `kind` and `nextIds` |
| `title` / `subtitle` | string | `"Handoff swimlanes"` | Header copy |
| `showTelemetry` | boolean | `true` | Show lane/handoff/gate counts |
| `onApprove` | `(stepId) => void` | - | Fires when a gate is approved |
| `className` | string | - | Merged after the component classes |

## Accessibility

- Approval gates are native buttons labelled "Approve gate: `<label>`" with `aria-pressed`; the state is also in the title ("Approved").
- Connector and gate tints carry meaning alongside that name: amber dashed while pending, emerald solid once approved.
- The board scrolls inside its own container (`overscroll-contain`) at 390px.

## Motion

- Nodes reveal once with a capped stagger (≤280ms); the gate check pops; connector color and opacity ease at 300ms; the gate keeps a 44px hit area around its 30px diamond.
- The example autoplays a gate approval every ~2.6s (approve, then reset), pauses on hover/focus, hands over on interaction, and parks under `prefers-reduced-motion`.

## Related

- [`handoff-relay`](#/docs/handoff-relay) - Sequential baton relay
- [`progress-tracker`](#/docs/progress-tracker) - Step progress without gates
