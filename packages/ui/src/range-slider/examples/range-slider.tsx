import * as React from "react"

import { RangeSlider } from "@kumi/ui/range-slider"

const VALUES: Array<[number, number]> = [
  [20, 80],
  [35, 65],
  [10, 50],
  [45, 90],
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function RangeSliderDemo() {
  const [value, setValue] = React.useState<[number, number]>([20, 80])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % VALUES.length
    setValue(VALUES[stageRef.current])
  })

  return (
    <div {...loop} className="w-full max-w-sm">
      <RangeSlider label="Throttle window" value={value} onValueChange={setValue} />
      <p className="pt-1 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        RANGE / {value[0]} — {value[1]}
      </p>
    </div>
  )
}
