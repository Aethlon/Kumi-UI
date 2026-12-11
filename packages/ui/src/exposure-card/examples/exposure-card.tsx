import * as React from "react"

import { ExposureCard } from "@kumi/ui/exposure-card"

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
    exposed: 32,
    breakdown: [
      { label: "Open storage buckets", count: 6 },
      { label: "Legacy admin panels", count: 4 },
    ],
  },
  {
    exposed: 64,
    breakdown: [
      { label: "Open storage buckets", count: 18 },
      { label: "Legacy admin panels", count: 9 },
    ],
  },
  {
    exposed: 128,
    breakdown: [
      { label: "Open storage buckets", count: 41 },
      { label: "Legacy admin panels", count: 22 },
    ],
  },
] as const

export function ExposureCardExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <ExposureCard
        label="Internet exposure"
        exposedAssets={current.exposed}
        totalAssets={480}
        surface="Public"
        breakdown={[...current.breakdown]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        EXPOSED {current.exposed} OF 480
      </p>
    </div>
  )
}

export default ExposureCardExample
