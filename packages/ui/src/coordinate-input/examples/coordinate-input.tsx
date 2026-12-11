import * as React from "react"

import { CoordinateInput, formatCoordinatePair, type CoordinatePairValue } from "@kumi/ui/coordinate-input"

const PRESETS: CoordinatePairValue[] = [
  { x: "12.500", y: "-3.250" },
  { x: "0", y: "0" },
  { x: "418.250", y: "96.750" },
  { x: "-8.125", y: "24.500" },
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

export default function CoordinateInputExample() {
  const [value, setValue] = React.useState<CoordinatePairValue>(PRESETS[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % PRESETS.length
    setValue(PRESETS[stageRef.current])
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-sm gap-4">
      <CoordinateInput label="Canvas point" value={value} onValueChange={setValue} />
      <p className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-emerald" />
        PAIR / {formatCoordinatePair(value) || "—"}
      </p>
    </div>
  )
}
