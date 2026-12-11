import * as React from "react"

import { DualRangeSlider } from "@kumi/ui/dual-range-slider"
import { Badge } from "@kumi/ui/badge"

const STAGES: Array<[number, number]> = [
  [20, 80],
  [40, 120],
  [0, 60],
  [90, 160],
]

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

export default function DualRangeSliderDemo() {
  const [range, setRange] = React.useState<[number, number]>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setRange(STAGES[stageRef.current])
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <DualRangeSlider
        label="Price range"
        value={range}
        onValueChange={(next) => {
          loop.handOver()
          setRange(next)
        }}
        min={0}
        max={200}
      />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground" aria-live="polite">
        <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-sky" />
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {range[0]} – {range[1]}
        </Badge>
      </p>
      <DualRangeSlider label="Disabled" defaultValue={[10, 40]} disabled />
    </div>
  )
}
