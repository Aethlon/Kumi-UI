# Brief card

An executive brief tile: one headline takeaway, a few supporting points, lifecycle status, and an Open action.

## When to use

- Use it for a decision-ready brief a leader scans in seconds.
- Use `SummaryCard` for a neutral TL;DR without a recommendation.
- Use `ReportCard` when the tile represents a full report document.

## Install

```tsx
import { BriefCard } from "@kumi/ui/brief-card"
```

## Usage

```tsx
<BriefCard
  title="Launch decision brief"
  context="For the Monday product council"
  headline="Ship the pricing change behind a flag this week."
  points={["Flag at 10% first.", "Rollback is a single toggle."]}
  status="ready"
  meta="Mina Rao · Mon 09:00"
  onOpen={openBrief}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | - | Brief title |
| `context` | `ReactNode` | - | Audience/meeting line |
| `headline` | `ReactNode` | - | The one takeaway, rendered as the heading |
| `points` | `ReactNode[]` | `[]` | Supporting points |
| `status` | `"draft" \| "ready" \| "shared"` | `"ready"` | Lifecycle Badge |
| `meta` | `ReactNode` | - | Dotmatrix author/date/audience line |
| `actionLabel` | `ReactNode` | `"Open brief"` | Primary button label |
| `onOpen` | `() => void` | - | Fired on Open; the card also counts opens locally |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or embedded |

Slots: `brief-card` (`data-status`), `brief-card-point`.

## Accessibility

- The headline is plain text at heading weight; status is a text Badge, not color alone.
- The open count is a `role="status"` dotmatrix readout.
- Points stagger in on mount and the open readout fades in each time it increments; the Open action is at least 44px tall on touch widths. Motion collapses under `prefers-reduced-motion`.
- Wraps at 390px.

## Do / don't

- Do write the headline as the decision, not the topic.
- Don't list more than ~4 points — that is a report, use `ReportCard`.
