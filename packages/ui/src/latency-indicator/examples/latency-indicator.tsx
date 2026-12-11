import * as React from "react"

import { LatencyIndicator } from "@kumi/ui/latency-indicator"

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

const STAGES = [
  {
    p50: 182,
    p95: 640,
    series: [140, 165, 150, 190, 175, 210, 168, 182, 195, 640, 172, 188, 160, 205, 176, 184],
  },
  {
    p50: 176,
    p95: 310,
    series: [150, 170, 162, 180, 175, 168, 172, 181, 169, 310, 177, 183, 166, 178, 174, 180],
  },
  {
    p50: 164,
    p95: 286,
    series: [145, 158, 152, 166, 160, 155, 163, 170, 159, 286, 162, 168, 154, 161, 157, 165],
  },
] as const

export default function LatencyIndicatorDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-sm flex-col gap-3">
      <LatencyIndicator p50={current.p50} p95={current.p95} series={[...current.series]} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Sample {stage + 1} of {STAGES.length} · p95 {current.p95}ms
      </p>
    </div>
  )
}
