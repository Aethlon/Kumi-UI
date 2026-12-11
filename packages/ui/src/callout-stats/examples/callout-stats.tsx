import * as React from "react"

import { CalloutStats } from "@kumi/ui/callout-stats"

import type { CalloutStat } from "../callout-stats.types"

/* Living preview: alternates quarter / month headlines on a 2.6s loop; the
   numbers fade to their new values. Pauses on hover/focus, hands over
   permanently on the first interaction, and stays static under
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

const PERIODS: Record<string, CalloutStat[]> = {
  quarter: [
    { id: "rev", label: "Revenue", value: 4.2, unit: "M USD", delta: "+8.2%", deltaDirection: "up", caption: "vs. previous quarter" },
    { id: "users", label: "Active users", value: 28410, delta: "+3.1%", deltaDirection: "up", caption: "30-day actives" },
    { id: "churn", label: "Churn", value: 1.9, unit: "%", delta: "-0.4%", deltaDirection: "down", caption: "vs. previous quarter" },
  ],
  month: [
    { id: "rev", label: "Revenue", value: 1.4, unit: "M USD", delta: "+2.0%", deltaDirection: "up", caption: "vs. previous month" },
    { id: "users", label: "Active users", value: 9612, delta: "+0.8%", deltaDirection: "up", caption: "30-day actives" },
    { id: "churn", label: "Churn", value: 2.1, unit: "%", delta: "+0.2%", deltaDirection: "up", caption: "vs. previous month" },
  ],
}

const ORDER = ["quarter", "month"] as const

export default function CalloutStatsDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % ORDER.length))
  const period = ORDER[stage % ORDER.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-lg flex-col gap-3">
      <CalloutStats ariaLabel="Headline numbers" stats={PERIODS[period]} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {period === "quarter" ? "THIS QUARTER" : "THIS MONTH"}
      </p>
    </div>
  )
}
