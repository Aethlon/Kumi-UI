import * as React from "react"

import { DiagnosticsCard } from "@kumi/ui/diagnostics-card"
import type { DiagnosticCheck } from "@kumi/ui/diagnostics-card"

const SCENARIOS: DiagnosticCheck[][] = [
  [
    { id: "api", label: "API reachable", status: "pass", detail: "42 ms" },
    { id: "db", label: "Database", status: "pass", detail: "Primary · healthy" },
    { id: "queue", label: "Queue depth", status: "warn", detail: "128 jobs waiting" },
    { id: "index", label: "Search index", status: "fail", detail: "Replica lag 41 s" },
  ],
  [
    { id: "api", label: "API reachable", status: "pass", detail: "38 ms" },
    { id: "db", label: "Database", status: "pass", detail: "Primary · healthy" },
    { id: "queue", label: "Queue depth", status: "pass", detail: "12 jobs waiting" },
    { id: "index", label: "Search index", status: "warn", detail: "Replica lag 9 s" },
  ],
  [
    { id: "api", label: "API reachable", status: "pass", detail: "41 ms" },
    { id: "db", label: "Database", status: "pass", detail: "Primary · healthy" },
    { id: "queue", label: "Queue depth", status: "pass", detail: "0 jobs waiting" },
    { id: "index", label: "Search index", status: "pass", detail: "Replica caught up" },
  ],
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

export default function DiagnosticsCardDemo() {
  const [lastRun, setLastRun] = React.useState("Not run yet")
  const [cycle, setCycle] = React.useState(0)
  const loop = useLivingLoop(() => setCycle((current) => (current + 1) % SCENARIOS.length))

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 max-w-sm gap-3">
      <DiagnosticsCard
        checks={SCENARIOS[cycle] ?? SCENARIOS[0]}
        onRunComplete={(checks) => {
          loop.handOver()
          const failed = checks.filter((check) => check.status === "fail").length
          setLastRun(failed > 0 ? `Finished · ${failed} failing` : "Finished · all passing")
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {lastRun.toUpperCase()}
      </p>
    </div>
  )
}
