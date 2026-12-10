# Milestone Bar

Diamond milestones along a progress track. Completed diamonds fill the track to the furthest reached point; each diamond is a button and the selected milestone is repeated as a text detail line with an overall progress bar beneath.

## Installation

```bash
npx shadcn@latest add @kumi/milestone-bar
```

## Usage

```tsx
import { MilestoneBar } from "@kumi/ui/milestone-bar"

export default function MilestoneBarDemo() {
  return (
    <MilestoneBar
      label="Product launch"
      milestones={[
        { id: "kickoff", label: "Kickoff", date: "02 Jan", status: "complete" },
        { id: "beta", label: "Closed beta", date: "20 Mar", status: "current" },
        { id: "launch", label: "Public launch", date: "02 May", status: "upcoming" },
      ]}
    />
  )
}
```

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `milestones` | `MilestoneItem[]` | `{ id, label, date?, status?, position? }` in chronological order. |
| `label` | `string` | Visible label and figure summary. |
| `currentIndex` | `number` | Derives complete/current/upcoming when items have no `status`. |
| `progress` | `number` | Overall 0-100 reach; derived from furthest reached diamond when omitted. |
| `selectedId` | `string` | Controlled selection; defaults to the current milestone. |
| `onSelect` | `(milestone, index) => void` | Fired when a diamond is activated. |

## Accessibility

- Every diamond is a button (`Tab` + `Enter`/`Space`) with an aria-label naming label, status and date.
- Status is also written as text in the detail line and figure summary - never colour alone.
- The figure `aria-label` summarises overall reach and every milestone status.

## Motion

- Diamond selection and track fill transition with eased tweens and collapse under `prefers-reduced-motion`.

## When to use

- Roadmaps, launch plans, and checklists with point-in-time goals.

## When not to use

- For duration work - use `phase-bar`, `swimlane-chart`, or `gantt-chart`.
- For sequential step completion without dates - `progress-tracker` reads better.
