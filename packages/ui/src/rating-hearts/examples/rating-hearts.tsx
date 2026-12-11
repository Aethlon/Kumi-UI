import * as React from "react"

import { RatingHearts } from "@kumi/ui/rating-hearts"
import { Badge } from "@kumi/ui/badge"

const VALUES = [3, 5, 2, 4, 3]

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

export default function RatingHeartsDemo() {
  const [rating, setRating] = React.useState(3)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % VALUES.length
    setRating(VALUES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-md gap-3">
      <RatingHearts label="How much did you love it" value={rating} onValueChange={setRating} allowClear />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {rating === 0 ? "unrated" : `${rating} / 5`}
        </Badge>
      </p>
      <RatingHearts label="Disabled" defaultValue={5} disabled />
    </div>
  )
}
