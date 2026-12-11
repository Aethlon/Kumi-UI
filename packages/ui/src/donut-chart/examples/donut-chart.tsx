import * as React from "react"

import { DonutChart } from "@kumi/ui/donut-chart"

const RUNS = [
  { label: "Search", value: 50 },
  { label: "Draft", value: 30 },
  { label: "Review", value: 20 },
]

const TOKENS = [
  { label: "Input", value: 62 },
  { label: "Output", value: 28 },
  { label: "Cached", value: 10 },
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

export default function DonutChartDemo() {
  const [view, setView] = React.useState<"runs" | "tokens">("runs")
  const loop = useLivingLoop(() =>
    setView((current) => (current === "runs" ? "tokens" : "runs")),
  )
  const data = view === "runs" ? RUNS : TOKENS

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <div className="flex items-center gap-1.5" role="group" aria-label="Dataset">
        {(["runs", "tokens"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => {
              loop.handOver()
              setView(key)
            }}
            className="min-h-11 rounded-lg border border-border/35 bg-card px-3 py-1.5 text-sm font-normal text-muted-foreground transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {key === "runs" ? "Run share" : "Token share"}
          </button>
        ))}
      </div>
      <DonutChart data={data} title={view === "runs" ? "Run share" : "Token share"} />
    </div>
  )
}
