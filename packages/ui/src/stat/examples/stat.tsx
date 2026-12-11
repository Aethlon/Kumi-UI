import * as React from "react"

import { Stat } from "@kumi/ui/stat"
import { useDemoValues } from "@kumi/ui/playground"

type StatValues = { trend: "up" | "down" | "flat"; live: boolean }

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

const STAGES: { trend: "up" | "down" | "flat"; delta: string; live: boolean }[] = [
  { trend: "up", delta: "+0.4%", live: false },
  { trend: "down", delta: "-0.2%", live: false },
  { trend: "flat", delta: "0.0%", live: true },
  { trend: "up", delta: "+0.1%", live: true },
]

export default function StatDemo() {
  const v = useDemoValues<StatValues>("stat")
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))

  /* A playground change takes over from the autoplay loop. */
  const initialValues = React.useRef(JSON.stringify(v))
  const playgroundTouched = JSON.stringify(v) !== initialValues.current
  const autoplay = STAGES[stage % STAGES.length]
  const trend = playgroundTouched ? v.trend : autoplay.trend
  const live = playgroundTouched ? v.live : autoplay.live
  const delta = playgroundTouched
    ? v.trend === "down"
      ? "-0.2%"
      : v.trend === "flat"
        ? "0.0%"
        : "+0.4%"
    : autoplay.delta

  return (
    <div {...loop.loopProps}>
      <Stat label="Uptime" value="99.2%" delta={delta} trend={trend} live={live} />
    </div>
  )
}
