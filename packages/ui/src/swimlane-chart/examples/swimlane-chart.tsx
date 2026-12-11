import * as React from "react"

import { SwimlaneChart } from "@kumi/ui/swimlane-chart"
import type { SwimlaneBlock, SwimlaneDef } from "@kumi/ui/swimlane-chart"
import { cn } from "@kumi/utils"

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

const LANES: SwimlaneDef[] = [
  { id: "design", label: "Design" },
  { id: "build", label: "Build" },
  { id: "qa", label: "QA" },
]

const BLOCKS: SwimlaneBlock[] = [
  { id: "wireframes", laneId: "design", label: "Wireframes", start: 0, end: 18, status: "complete", progress: 100 },
  { id: "ui-kit", laneId: "design", label: "UI kit", start: 16, end: 38, status: "active", progress: 65 },
  { id: "api", laneId: "build", label: "API layer", start: 22, end: 58, status: "active", progress: 40 },
  { id: "frontend", laneId: "build", label: "Frontend", start: 52, end: 84, status: "pending" },
  { id: "usability", laneId: "qa", label: "Usability test", start: 44, end: 62, status: "blocked", progress: 20 },
  { id: "regression", laneId: "qa", label: "Regression pass", start: 80, end: 100, status: "pending" },
]

const FILTERS = ["all", "design", "build", "qa"] as const

function SwimlaneChartExample() {
  const [laneFilter, setLaneFilter] = React.useState<string>("all")
  const loop = useLivingLoop(() => {
    setLaneFilter((current) => FILTERS[(FILTERS.indexOf(current as (typeof FILTERS)[number]) + 1) % FILTERS.length])
  })
  const lanes = laneFilter === "all" ? LANES : LANES.filter((lane) => lane.id === laneFilter)

  return (
    <div {...loop.loopProps} className="grid w-full max-w-2xl gap-4">
      <SwimlaneChart
        label="Release 2.4 schedule"
        lanes={lanes}
        blocks={BLOCKS}
        formatValue={(v) => `W${Math.round(v / 10) + 1}`}
      />
      <div className="flex flex-wrap items-center gap-2">
        {[{ id: "all", label: "All lanes" }, ...LANES].map((lane) => {
          const active = laneFilter === lane.id
          return (
            <button
              key={lane.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                loop.handOver()
                setLaneFilter(lane.id)
              }}
              className={cn(
                "inline-flex min-h-11 items-center rounded-lg border border-border/35 px-3 py-1.5 text-xs font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none sm:min-h-9",
                active
                  ? "bg-foreground text-background"
                  : "bg-muted/50 text-foreground hover:bg-muted",
              )}
            >
              {lane.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { SwimlaneChartExample }
export default SwimlaneChartExample
