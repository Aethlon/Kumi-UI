import * as React from "react"

import { RiskPanel, type RiskPanelRisk } from "@kumi/ui/risk-panel"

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

const RISKS: RiskPanelRisk[] = [
  { id: "r1", title: "Data pipeline outage", level: "critical", likelihood: 6, impact: 9 },
  { id: "r2", title: "Vendor lock-in", level: "high", likelihood: 7, impact: 6 },
  { id: "r3", title: "Hiring freeze", level: "medium", likelihood: 5, impact: 5 },
  { id: "r4", title: "Minor UI regression", level: "low", likelihood: 3, impact: 2 },
]

export function RiskPanelExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % 2))
  const highOnly = stage % 2 === 1
  const risks = highOnly
    ? RISKS.filter((risk) => risk.level === "high" || risk.level === "critical")
    : RISKS

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <RiskPanel risks={risks} />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Showing: {highOnly ? "High and critical" : "All risks"}
      </p>
    </div>
  )
}

export default RiskPanelExample
