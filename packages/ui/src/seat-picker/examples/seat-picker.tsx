import * as React from "react"

import { SeatPicker } from "../seat-picker"

const SEAT_STAGES = [2, 3, 4, 5] as const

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

export default function SeatPickerExample() {
  const [seats, setSeats] = React.useState<number>(SEAT_STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % SEAT_STAGES.length
    setSeats(SEAT_STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-sm gap-3">
      <SeatPicker pricePerSeat={12} value={seats} onValueChange={setSeats} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SEATS: {seats} · TOTAL: ${seats * 12}
      </p>
    </div>
  )
}
