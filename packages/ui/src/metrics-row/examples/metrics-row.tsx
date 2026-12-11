import * as React from "react"

import { MetricsRow } from "@kumi/ui/metrics-row"
import type { MetricsRowItem } from "@kumi/ui/metrics-row"

const TODAY: MetricsRowItem[] = [
  { id: "latency", label: "p95 latency", value: 184, unit: "ms", delta: 2.1, status: "pass", detail: "Budget 250 ms" },
  { id: "errors", label: "Error rate", value: 0.42, unit: "%", delta: -8.2, status: "pass" },
  { id: "queue", label: "Queue depth", value: 128, delta: 14.0, status: "warn", detail: "Above 100" },
  { id: "cache", label: "Cache hit rate", value: 97.6, unit: "%", status: "pass" },
]

const WEEK: MetricsRowItem[] = [
  { id: "latency", label: "p95 latency", value: 201, unit: "ms", delta: -3.4, status: "pass", detail: "Budget 250 ms" },
  { id: "errors", label: "Error rate", value: 0.51, unit: "%", delta: 4.0, status: "warn" },
  { id: "queue", label: "Queue depth", value: 96, delta: -6.1, status: "pass", detail: "Above 100" },
  { id: "cache", label: "Cache hit rate", value: 96.9, unit: "%", delta: -0.7, status: "neutral" },
]

/* Living preview: alternates today/7-day rows every 2.6s so values, deltas
   and status words visibly change. Pauses on hover/focus, hands over
   permanently on first interaction, static under reduced motion. */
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

  return {
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: () => setEngaged(true),
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") setEngaged(true)
      },
    },
  }
}

export default function MetricsRowDemo() {
  const [week, setWeek] = React.useState(false)
  const loop = useLivingLoop(() => setWeek((current) => !current))

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <MetricsRow metrics={week ? WEEK : TODAY} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {week ? "LAST 7 DAYS" : "TODAY"}
      </p>
    </div>
  )
}
