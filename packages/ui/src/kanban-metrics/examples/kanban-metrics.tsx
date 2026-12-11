import * as React from "react"

import { KanbanMetrics } from "@kumi/ui/kanban-metrics"
import type { KanbanColumnMetric } from "@kumi/ui/kanban-metrics"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const COLUMNS: KanbanColumnMetric[] = [
  { id: "backlog", label: "Backlog", count: 42, wipLimit: 50, throughput: 0, leadTimeDays: 18.4 },
  { id: "progress", label: "In progress", count: 9, wipLimit: 8, throughput: 6, leadTimeDays: 4.2 },
  { id: "review", label: "Review", count: 6, wipLimit: 6, throughput: 5, leadTimeDays: 1.8 },
  { id: "done", label: "Done", count: 18, throughput: 7, leadTimeDays: 0 },
]

const IDS = COLUMNS.map((column) => column.id)

function KanbanMetricsExample() {
  const [selectedId, setSelectedId] = React.useState<string>(IDS[1])
  const indexRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % IDS.length
    setSelectedId(IDS[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="grid w-full">
      <KanbanMetrics
        label="Sprint board"
        columns={COLUMNS}
        selectedId={selectedId}
        onSelect={(column) => {
          loop.handOver()
          setSelectedId(column.id)
        }}
      />
    </div>
  )
}

export { KanbanMetricsExample }
export default KanbanMetricsExample
