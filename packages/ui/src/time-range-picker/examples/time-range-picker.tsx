import * as React from "react"

import { TimeRangePicker, type TimeRangeValue } from "@kumi/ui/time-range-picker"
import { Badge } from "@kumi/ui/badge"

const STAGES: TimeRangeValue[] = [
  { start: "09:00", end: "17:30" },
  { start: "08:00", end: "12:00" },
  { start: "13:00", end: "17:00" },
  { start: "09:30", end: "18:00" },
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

export default function TimeRangePickerDemo() {
  const [range, setRange] = React.useState<TimeRangeValue>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setRange(STAGES[stageRef.current])
  })
  return (
    <div {...loop} className="grid w-full max-w-md gap-3">
      <TimeRangePicker value={range} onValueChange={setRange} />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground" aria-live="polite">
        <span aria-hidden className="size-1.5 rounded-full bg-rx-emerald" />
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {range.start} – {range.end}
        </Badge>
      </p>
      <TimeRangePicker label="Disabled" defaultValue={{ start: "08:00", end: "12:00" }} disabled />
    </div>
  )
}
