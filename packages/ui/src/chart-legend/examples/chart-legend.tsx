import * as React from "react"

import { ChartLegend, type ChartLegendItem } from "@kumi/ui/chart-legend"

const SERIES: ChartLegendItem[] = [
  { id: "runs", label: "Runs", value: "12.4k", color: "var(--chart-1)" },
  { id: "errors", label: "Errors", value: "312", color: "var(--chart-5)" },
  { id: "retries", label: "Retries", value: "1.1k", color: "var(--chart-3)" },
]

const BARS: Record<string, number[]> = {
  runs: [62, 78, 70, 88, 82, 95],
  errors: [18, 12, 22, 10, 15, 9],
  retries: [30, 26, 34, 28, 31, 24],
}

/* Deterministic visibility states the autoplay cycles through. */
const VISIBILITY_STEPS: string[][] = [[], ["errors"], ["errors", "retries"], ["runs", "errors", "retries"]]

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

export function ChartLegendExample() {
  const [hiddenIds, setHiddenIds] = React.useState<string[]>([])
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stepRef.current = (stepRef.current + 1) % VISIBILITY_STEPS.length
    setHiddenIds(VISIBILITY_STEPS[stepRef.current])
  })
  const visible = SERIES.filter((item) => !hiddenIds.includes(item.id))
  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <ChartLegend
        items={SERIES}
        hiddenIds={hiddenIds}
        onVisibilityChange={(next) => {
          loop.handOver()
          setHiddenIds(next)
        }}
      />
      <div className="flex h-32 items-end gap-3 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]" role="img" aria-label="Grouped bars for visible series">
        {visible.map((item) => (
          <div
            key={item.id}
            className="s02-overlay-in flex flex-1 items-end gap-1 motion-reduce:animate-none"
            aria-hidden="true"
          >
            {BARS[item.id].map((value, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-md transition-[height] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                style={{ height: `${value}%`, backgroundColor: item.color }}
              />
            ))}
          </div>
        ))}
        {visible.length === 0 ? (
          <p className="w-full text-center font-dotmatrix text-xs text-muted-foreground">ALL SERIES HIDDEN</p>
        ) : null}
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        VISIBLE / {visible.length > 0 ? visible.map((item) => item.label.toUpperCase()).join(", ") : "NONE"}
      </p>
    </div>
  )
}

export default ChartLegendExample
