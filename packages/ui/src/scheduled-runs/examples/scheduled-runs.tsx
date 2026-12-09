import { ScheduledRuns } from "@kumi/ui/scheduled-runs"

export default function ScheduledRunsDemo() {
  return (
    <ScheduledRuns
      sessions={[
        { day: "Mon", limit: 10, tasks: [{ id: "1", title: "Dependency audit", units: 4 }, { id: "2", title: "Schema lint", units: 3 }] },
        { day: "Tue", limit: 10, tasks: [{ id: "3", title: "Full backfill batch", units: 9, split: true }] },
        { day: "Wed", limit: 10, tasks: [{ id: "4", title: "Backfill part 2", units: 5, split: true }] },
        { day: "Thu", limit: 10, tasks: [{ id: "5", title: "Canary trace sweep", units: 6 }] },
        { day: "Fri", limit: 10, tasks: [{ id: "6", title: "Weekly release notes", units: 3 }] },
      ]}
    />
  )
}
