import * as React from "react"

import { ChartAnnotations, type ChartAnnotation } from "@kumi/ui/chart-annotations"

const ANNOTATIONS: ChartAnnotation[] = [
  { id: "n1", label: "Launch", description: "Q1 board shipped to beta", position: 14, meta: "MAR 12", tone: "sky" },
  { id: "n2", label: "Dip", description: "Ingest outage, 40 minutes", position: 44, meta: "APR 03 · -18%", tone: "rose" },
  { id: "n3", label: "Pricing", description: "New tiers announced", position: 68, meta: "MAY 21", tone: "amber" },
  { id: "n4", label: "Peak", description: "Record weekly runs", position: 90, meta: "JUN 09 · +31%", tone: "emerald" },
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

export function ChartAnnotationsExample() {
  const [stage, setStage] = React.useState(1)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % ANNOTATIONS.length))
  const selectedId = ANNOTATIONS[stage]?.id
  const selected = ANNOTATIONS.find((annotation) => annotation.id === selectedId)
  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <ChartAnnotations
        annotations={ANNOTATIONS}
        selectedId={selectedId}
        onSelect={(id) => {
          loop.handOver()
          const index = ANNOTATIONS.findIndex((annotation) => annotation.id === id)
          if (index >= 0) setStage(index)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {selected ? selected.label.toUpperCase() : "NONE"}
        {selected ? ` · ${selected.meta ?? ""}` : ""}
      </p>
    </div>
  )
}

export default ChartAnnotationsExample
