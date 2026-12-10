# Schedule Card

A single recurring job at a glance: status badge, next/last run in dotmatrix, cadence, a short list of upcoming entries, and an optional "Run now" button.

## Installation

```bash
npx shadcn@latest add @kumi/schedule-card
```

## Usage

```tsx
import { ScheduleCard } from "@kumi/ui/schedule-card"

export function ScheduleDemo() {
  return (
    <ScheduleCard
      title="nightly-report"
      nextRun="09:00"
      lastRun="08:00"
      frequency="Daily · 09:00 UTC"
      entries={[{ id: "export", label: "export-warehouse", time: "09:00" }]}
      onRunNow={() => runJob("nightly-report")}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Schedule"` | Job name |
| `description` | `string` | — | One-line summary under the title |
| `nextRun` / `lastRun` | `string` | — | Shown verbatim in dotmatrix |
| `frequency` | `string` | — | Cadence summary, e.g. `"Daily · 09:00 UTC"` |
| `status` | `scheduled \| running \| done \| failed` | `"scheduled"` | Status badge |
| `entries` | `{ id, label, time }[]` | `[]` | Upcoming entries listed under the summary |
| `onRunNow` | `() => void` | — | Shows a "Run now" button when set |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and padding |

## Accessibility

- Run/entry times are plain text in the dotmatrix face, never colour-coded alone.
- "Run now" is a real `Button`; the entries list is a labelled list (`aria-label="Upcoming entries"`).

## Motion

- No decorative animation; transitions use the snappy ease and collapse under `prefers-reduced-motion`.

## When to use

- One recurring job per card: reports, syncs, digests.

## When not to use

- Cron expressions — use `CronCard`; a full week — use `ScheduleView`.
