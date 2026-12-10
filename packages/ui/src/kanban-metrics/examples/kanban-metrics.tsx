import * as React from "react"

import { KanbanMetrics } from "@kumi/ui/kanban-metrics"
import type { KanbanColumnMetric } from "@kumi/ui/kanban-metrics"

const COLUMNS: KanbanColumnMetric[] = [
  { id: "backlog", label: "Backlog", count: 42, wipLimit: 50, throughput: 0, leadTimeDays: 18.4 },
  { id: "progress", label: "In progress", count: 9, wipLimit: 8, throughput: 6, leadTimeDays: 4.2 },
  { id: "review", label: "Review", count: 6, wipLimit: 6, throughput: 5, leadTimeDays: 1.8 },
  { id: "done", label: "Done", count: 18, throughput: 7, leadTimeDays: 0 },
]

function KanbanMetricsExample() {
  const [showWipLimit, setShowWipLimit] = React.useState(true)

  return (
    <div className="grid w-full gap-4">
      <KanbanMetrics label="Sprint board" columns={COLUMNS} showWipLimit={showWipLimit} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          aria-pressed={showWipLimit}
          onClick={() => setShowWipLimit((s) => !s)}
          className="rounded-lg border border-border/35 bg-muted/50 px-2.5 py-1.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {showWipLimit ? "WIP limits shown" : "WIP limits hidden"}
        </button>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          75 cards total
        </span>
      </div>
    </div>
  )
}

export { KanbanMetricsExample }
export default KanbanMetricsExample
