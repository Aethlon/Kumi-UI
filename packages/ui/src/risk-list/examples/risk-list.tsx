import * as React from "react"

import { RiskList, type RiskListItem } from "@kumi/ui/risk-list"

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

const RISKS: RiskListItem[] = [
  { id: "r1", title: "API rate-limit breach", level: "critical", likelihood: 8, impact: 8, owner: "Platform" },
  { id: "r2", title: "Stale feature flags", level: "medium", likelihood: 5, impact: 4, owner: "Growth" },
  { id: "r3", title: "Docs drift", level: "low", likelihood: 4, impact: 2, owner: "Docs" },
]

export function RiskListExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % 2))
  const criticalOnly = stage % 2 === 1
  const risks = criticalOnly ? RISKS.filter((risk) => risk.level === "critical") : RISKS

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <RiskList risks={risks} />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Showing: {criticalOnly ? "Critical only" : "All risks"}
      </p>
    </div>
  )
}

export default RiskListExample
