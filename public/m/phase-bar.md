# Phase Bar

Equal segments, each filled to its own progress, with the active phase marked as the current step. Segments are buttons; the selected phase repeats as a text detail line with a status badge and overall progress bar.

## Installation

```bash
npx shadcn@latest add @kumi/phase-bar
```

## Usage

```tsx
import { PhaseBar } from "@kumi/ui/phase-bar"

export default function PhaseBarDemo() {
  return (
    <PhaseBar
      label="Redesign project"
      phases={[
        { id: "discover", label: "Discover", progress: 100, status: "complete" },
        { id: "design", label: "Design", progress: 40, status: "current", detail: "Mockups in review." },
        { id: "build", label: "Build", progress: 0, status: "upcoming" },
      ]}
    />
  )
}
```

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `phases` | `PhaseItem[]` | `{ id, label, progress?, status?, detail? }` in order. |
| `label` | `string` | Visible label and figure summary. |
| `currentIndex` | `number` | Derives complete/current/upcoming when items have no `status`. |
| `selectedId` | `string` | Controlled selection; defaults to the current phase. |
| `onSelect` | `(phase, index) => void` | Fired when a segment is activated. |

Progress defaults: complete `100`, current `50`, upcoming `0`. Overall progress is the mean of segment progress.

## Accessibility

- The current segment carries `aria-current="step"`.
- Every segment button names label, status and percent complete; the detail line repeats them as text, so fill width is never the only signal.
- The figure `aria-label` summarises overall completion and the current phase.

## Motion

- Segment fills transition width with eased layout tweens and collapse under `prefers-reduced-motion`.

## When to use

- Projects with a handful of sequential phases and one active phase.

## When not to use

- For point events on a date scale - use `milestone-bar`.
- For parallel workstreams - use `swimlane-chart`.
