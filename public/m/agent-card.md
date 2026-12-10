import { AgentCard } from "@kumi/ui/agent-card"

# AgentCard

AgentCard is a compact summary of one agent: who it is, what it is doing right now, how far along it is, and a line of machine-readable meta. It pairs an initials avatar, a status indicator, and an optional progress bar inside a single matte card surface.

Use AgentCard in rosters, run lists, and dashboards where several agents need to be scanned at a glance. For a full run transcript or step-by-step activity, pair it with a detail view or an activity stream instead of stuffing more rows into the card.

## Installation

```bash
npx shadcn@latest add @kumi/agent-card
```

## Usage

```tsx
import { AgentCard } from "@kumi/ui/agent-card"

<AgentCard
  name="Atlas"
  role="Indexer"
  status="running"
  task="Indexing workspace sources"
  progress={72}
  meta="RUN #A013F · 00:04:12"
/>
```

<div className="mt-6 grid gap-4 sm:grid-cols-2">
  <AgentCard
    name="Atlas"
    role="Indexer"
    status="running"
    task="Indexing workspace sources"
    progress={72}
    meta="RUN #A013F · 00:04:12"
  />
  <AgentCard
    name="Beacon"
    role="Reviewer"
    status="idle"
    task="Waiting for the next run"
    meta="QUEUE · 03 PENDING"
  />
</div>

## API

- `name` — required. The agent display name. The first letters of the first two words become the avatar initials.
- `role` — optional subtitle under the name, such as a job or team label.
- `status` — one of `online`, `running`, `busy`, `idle`, `offline`, `paused`, `error`, or `complete`. Defaults to `idle`. Drives the status dot and its label.
- `task` — optional one-line description of the current work, shown under the header row.
- `progress` — optional number from 0 to 100. When provided, a progress bar renders below the task.
- `meta` — optional machine-readable line in the data face, for run IDs, elapsed time, or queue counters.
- `className` — additional classes merged onto the root card element.

## Motion

- The card pops in on mount, and a status change re-pops the status indicator instead of snapping.
- Task text swaps with a short rise-and-fade; the progress fill tweens its width over ~450ms on the smooth easing.
- The card lifts on hover and honours `prefers-reduced-motion` (all tweens collapse to the end state).

## Accessibility

- The root exposes `data-status` and the status indicator is a live `role="status"` with a text label.
- Progress bars carry an accessible `"<name> task progress"` label and a numeric value.
