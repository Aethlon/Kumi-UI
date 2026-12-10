# Plan viewer

A plan document for an agent run: goal, numbered steps with per-step state, a telemetry strip, a completion meter and an approve / undo action.

## Installation

```bash
npx shadcn@latest add @kumi/plan-viewer
```

## Usage

```tsx
import { PlanViewer } from "@kumi/ui/plan-viewer"

<PlanViewer
  title="Consolidate billing settings"
  goal="Merge the subscription and invoicing panels."
  steps={[
    { title: "Audit current billing routes", detail: "14 routes", state: "done" },
    { title: "Implement the combined panel", state: "running" },
    { title: "Verify invoices and exports", state: "pending" },
  ]}
  onApprove={() => recordSignOff()}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Plan"` | Surface heading (also the accessible name) |
| `goal` | `string` | — | Objective block above the steps |
| `steps` | `PlanStep[]` | — | `{ title, detail?, state?: "done" \| "running" \| "pending" }` |
| `subtitle` | `string` | — | Secondary header line |
| `showTelemetry` | `boolean` | `true` | Steps / progress / remaining / verdict strip |
| `labels` | `PlanViewerLabels` | — | Override `approve`, `approved`, `undo`, `goal` |
| `onApprove` | `() => void` | — | Shows the approve action; fires after the plan is signed |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- Step state is written out (`done`, `running`, `pending`) next to the tinted row, never colour alone.
- The approve and undo controls are real buttons; the verdict change is mirrored in a polite live region.
- Every control keeps `focus-visible:ring-3 focus-visible:ring-ring/50`; buttons are 44px tall on touch widths.

## Motion

- Steps cascade in once on mount (`s02-list-in`, ≤ 290ms) and never loop.
- Telemetry values and the status pill tween to their new reading on change (`--ease-snappy`); the approve / undo actions stage in and out through presence.
- Progress fill transitions; `prefers-reduced-motion` collapses everything to the final state.

## Do / Don't

- Do keep one step `running` at a time unless steps execute in parallel.
- Don't render the approve action without `onApprove` — the footer only exists when the caller can react to it.
