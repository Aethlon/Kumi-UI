import * as React from "react"

import { MonitorCard, type MonitorCardStatus } from "@kumi/ui/monitor-card"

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
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const STAGES: { status: MonitorCardStatus; uptime: number; latencyMs?: number }[] = [
  { status: "up", uptime: 99.98, latencyMs: 42 },
  { status: "degraded", uptime: 99.41, latencyMs: 640 },
  { status: "down", uptime: 99.31 },
]

export function MonitorCardExample() {
  const [stage, setStage] = React.useState(0)
  const [checks, setChecks] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]
  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <MonitorCard
        name="API health check"
        target="api.example.com/health"
        status={current.status}
        uptime={current.uptime}
        latencyMs={current.latencyMs}
        lastChecked="08:42"
        intervalLabel="60S"
        onCheckNow={() => setChecks((count) => count + 1)}
      />
      <MonitorCard
        name="Checkout flow"
        target="checkout.example.com"
        status="degraded"
        uptime={99.41}
        latencyMs={640}
        lastChecked="08:41"
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs text-muted-foreground tabular-nums"
      >
        MANUAL CHECKS {checks}
      </p>
    </div>
  )
}

export default MonitorCardExample
