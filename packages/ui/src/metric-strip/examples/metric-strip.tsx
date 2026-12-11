import * as React from "react"

import { MetricStrip } from "@kumi/ui/metric-strip"
import type { MetricStripItem } from "@kumi/ui/metric-strip"

const TODAY: MetricStripItem[] = [
  { id: "sessions", label: "Sessions", value: 12849, delta: 12.4 },
  { id: "errors", label: "Errors", value: 37, delta: -8.2 },
  { id: "p95", label: "p95 latency", value: 184, unit: "ms", delta: 2.1 },
  { id: "uptime", label: "Uptime", value: 99.98, unit: "%" },
]

const YESTERDAY: MetricStripItem[] = [
  { id: "sessions", label: "Sessions", value: 11432, delta: 4.6 },
  { id: "errors", label: "Errors", value: 41, delta: 1.9 },
  { id: "p95", label: "p95 latency", value: 180, unit: "ms", delta: -0.8 },
  { id: "uptime", label: "Uptime", value: 99.95, unit: "%" },
]

/* Living preview: alternates today/yesterday metrics every 2.6s. Pauses on
   hover/focus, hands over permanently on first interaction, static under
   prefers-reduced-motion. */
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

export default function MetricStripDemo() {
  const [yesterday, setYesterday] = React.useState(false)
  const loop = useLivingLoop(() => setYesterday((current) => !current))

  return (
    <div {...loop.loopProps} className="grid w-full max-w-lg gap-3">
      <MetricStrip metrics={yesterday ? YESTERDAY : TODAY} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {yesterday ? "YESTERDAY" : "TODAY"}
      </p>
    </div>
  )
}
