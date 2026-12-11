import * as React from "react"

import { MeteringChart } from "@kumi/ui/metering-chart"

const BASE_DAYS = [
  { label: "M", units: 42 },
  { label: "T", units: 58 },
  { label: "W", units: 49 },
  { label: "T", units: 71 },
  { label: "F", units: 64 },
  { label: "S", units: 39 },
]

const LIVE_UNITS = [52, 71, 44, 66] as const

/* Living preview: bumps the live "NOW" bar every 2.6s (the chart's own
   real-time tick adds a smaller drift). Pauses on hover/focus, hands over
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

export default function MeteringChartDemo() {
  const [phase, setPhase] = React.useState(0)
  const loop = useLivingLoop(() => setPhase((current) => (current + 1) % LIVE_UNITS.length))

  return (
    <div {...loop.loopProps}>
      <MeteringChart
        days={[
          ...BASE_DAYS,
          { label: "NOW", units: LIVE_UNITS[phase], live: true },
        ]}
      />
    </div>
  )
}
