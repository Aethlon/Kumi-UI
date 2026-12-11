import * as React from "react"

import { MetricCard } from "@kumi/ui/metric-card"
import { useDemoValues } from "@kumi/ui/playground"

type MetricCardValues = { trend: "up" | "down" | "flat"; live: boolean }

const PHASES = [
  { value: "99.2%", delta: "+0.4%", trend: "up" as const },
  { value: "99.6%", delta: "+0.8%", trend: "up" as const },
  { value: "98.9%", delta: "-0.2%", trend: "down" as const },
]

/* Living preview: cycles the headline value and delta every 2.6s until the
   user interacts; the playground trend/live controls below the stage then
   take over. Pauses on hover/focus, static under reduced motion. */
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
    engaged,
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

export default function MetricCardDemo() {
  const v = useDemoValues<MetricCardValues>("metric-card")
  const [phase, setPhase] = React.useState(0)
  const loop = useLivingLoop(() => setPhase((current) => (current + 1) % PHASES.length))
  const current = PHASES[phase]

  return (
    <div {...loop.loopProps} className="w-full max-w-sm">
      {loop.engaged ? (
        <MetricCard
          label="Uptime"
          value="99.2%"
          delta={v.trend === "down" ? "-0.2%" : "+0.4%"}
          trend={v.trend}
          live={v.live}
        />
      ) : (
        <MetricCard label="Uptime" value={current.value} delta={current.delta} trend={current.trend} />
      )}
    </div>
  )
}
