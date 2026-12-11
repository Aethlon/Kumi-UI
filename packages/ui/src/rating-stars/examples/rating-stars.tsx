import * as React from "react"

import { RatingStars } from "@kumi/ui/rating-stars"
import { Badge } from "@kumi/ui/badge"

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

export default function RatingStarsDemo() {
  const [rating, setRating] = React.useState(4)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % VALUES.length
    setRating(VALUES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-md gap-3">
      <RatingStars label="Rate this run" value={rating} onValueChange={setRating} allowClear />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {rating === 0 ? "unrated" : `${rating} / 5`}
        </Badge>
      </p>
      <RatingStars label="Disabled" defaultValue={3} disabled />
    </div>
  )
}
