import * as React from "react"

import { AlertRuleCard } from "@kumi/ui/alert-rule-card"

/* Living preview: cycles the first rule enabled -> paused -> enabled on a
   2.6s loop. Pauses on hover/focus, hands over permanently on the first
   interaction, and stays static under prefers-reduced-motion. */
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

export function AlertRuleCardExample() {
  const [enabled, setEnabled] = React.useState(true)
  const loop = useLivingLoop(() => setEnabled((value) => !value))
  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <AlertRuleCard
        title="High p95 latency"
        metric="p95 latency"
        operator=">"
        threshold={800}
        unit="ms"
        duration="5m"
        severity="page"
        description="Pages the on-call when checkout latency stays high for five minutes."
        lastTriggered="08:42"
        enabled={enabled}
        onEnabledChange={(next) => {
          loop.handOver()
          setEnabled(next)
        }}
      />
      <AlertRuleCard
        title="Low cache hit rate"
        metric="cache hit rate"
        operator="<"
        threshold={90}
        unit="%"
        duration="15m"
        severity="ticket"
        defaultEnabled={false}
        description="Opens a ticket when the cache stops absorbing reads."
      />
    </div>
  )
}

export default AlertRuleCardExample
