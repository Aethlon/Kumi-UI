import * as React from "react"

import { HeroMetric } from "@kumi/ui/hero-metric"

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

const SERIES = {
  up: [4, 7, 5, 9, 6, 11, 8, 12, 10, 14, 12, 16],
  down: [16, 13, 14, 11, 12, 9, 11, 8, 10, 7, 9, 6],
}

export default function HeroMetricDemo() {
  const [down, setDown] = React.useState(false)
  const loop = useLivingLoop(() => setDown((current) => !current))

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <HeroMetric
        label="Runs per hour"
        value={down ? 6842 : 12849}
        unit="runs"
        delta={down ? -6.8 : 18.2}
        data={down ? SERIES.down : SERIES.up}
        caption={down ? "Falling behind the 7-day average" : "Above the 7-day average of 10,412 runs"}
      />
    </div>
  )
}
