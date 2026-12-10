# Stage Tracker

A horizontal timeline of pipeline stages. Nodes show complete / current / pending / failed state with a dotmatrix timestamp or duration, a brand fill line tracks progress, and selecting a node repeats its detail as text below.

## When to use

- Use it for one run moving through a fixed sequence of stages.
- Do not use it for a scrollable job history — use `PipelineView` for the list form.

## Install

```tsx
import { StageTracker } from "@kumi/ui/stage-tracker"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | Pipeline stages | Visible label; also summarised in `aria-label` |
| stages | StageTrackerStage[] | Queued…Verify example | `{ id, label, status?, meta?, detail? }` |
| currentIndex | number | — | Current stage when stages carry no status |
| selectedId / onSelectStage | string / fn | — | Controlled selection; detail line updates on click |

## Accessibility

- Nodes are buttons labelled `Build, complete, 08:38` with pressed state and the visible focus ring; the whole tracker is a labelled `figure` summarising every stage in text.
- State is icon + word + timestamp, never colour alone. Fill motion collapses under `prefers-reduced-motion`.
- Columns shrink (`minmax(0, 1fr)`) with truncating labels so five stages stay usable at 390px.

## Do / Don't

- Do give the current stage a `meta` such as `RUNNING` so its state reads at a glance.
- Don't colour a failed node emerald-to-be-safe; use the failed state and detail text.
