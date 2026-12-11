import * as React from "react"

import { QuarterPicker, type QuarterValue } from "@kumi/ui/quarter-picker"
import { Badge } from "@kumi/ui/badge"

const VALUES: QuarterValue[] = [
  { year: 2026, quarter: 3 },
  { year: 2026, quarter: 4 },
  { year: 2027, quarter: 1 },
  { year: 2027, quarter: 2 },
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

export default function QuarterPickerDemo() {
  const [quarter, setQuarter] = React.useState<QuarterValue>({ year: 2026, quarter: 3 })
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % VALUES.length
    setQuarter(VALUES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-md gap-3">
      <QuarterPicker label="Billing quarter" value={quarter} onValueChange={setQuarter} />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {quarter.year} · Q{quarter.quarter}
        </Badge>
      </p>
      <QuarterPicker label="Disabled" defaultValue={{ year: 2026, quarter: 1 }} disabled />
    </div>
  )
}
