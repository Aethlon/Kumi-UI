import * as React from "react"

import { Rating } from "@kumi/ui/rating"

const VALUES = [4, 5, 3, 4, 2]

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

export default function RatingDemo() {
  const [value, setValue] = React.useState(4)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % VALUES.length
    setValue(VALUES[stageRef.current])
  })

  return (
    <div {...loop} className="flex flex-wrap items-center gap-6">
      <Rating value={value} onValueChange={setValue} />
      <Rating mode="thumbs" defaultValue={1} />
    </div>
  )
}
