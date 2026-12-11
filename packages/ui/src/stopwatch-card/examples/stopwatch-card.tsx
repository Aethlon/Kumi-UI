import * as React from "react"

import { StopwatchCard } from "@kumi/ui/stopwatch-card"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. The loop starts the stopwatch,
   then alternates Pause/Start every 2.6s so elapsed time visibly freezes
   and resumes; hover/focus hold it paused without handing over. */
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
    paused,
    engaged,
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

export default function StopwatchCardExample() {
  const [running, setRunning] = React.useState(true)
  const loop = useLivingLoop(() => {
    setRunning((value) => !value)
  })
  const effectiveRunning = loop.paused && !loop.engaged ? false : running

  return (
    <div {...loop.loopProps} className="w-full max-w-md">
      <StopwatchCard
        label="Build time"
        intervalMs={100}
        running={effectiveRunning}
        onRunningChange={(next) => {
          loop.handOver()
          setRunning(next)
        }}
      />
    </div>
  )
}
