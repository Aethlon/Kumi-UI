import * as React from "react"

import { ColumnChart } from "@kumi/ui/column-chart"

const TASKS = [
  { label: "Search", value: 128 },
  { label: "Summarise", value: 84 },
  { label: "Draft email", value: 52 },
  { label: "Code review", value: 96 },
]

const MODELS = [
  { label: "Ember 1.1", value: 214 },
  { label: "Ember lite", value: 67 },
  { label: "Haiku class", value: 112 },
]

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

export default function ColumnChartDemo() {
  const [view, setView] = React.useState<"tasks" | "models">("tasks")
  const loop = useLivingLoop(() =>
    setView((current) => (current === "tasks" ? "models" : "tasks")),
  )
  const data = view === "tasks" ? TASKS : MODELS

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center gap-1.5" role="group" aria-label="Dataset">
        {(["tasks", "models"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => {
              loop.handOver()
              setView(key)
            }}
            className="inline-flex min-h-11 items-center rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-muted-foreground transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {key === "tasks" ? "By task" : "By model"}
          </button>
        ))}
      </div>
      <ColumnChart data={data} title="Tokens used (K)" />
    </div>
  )
}
