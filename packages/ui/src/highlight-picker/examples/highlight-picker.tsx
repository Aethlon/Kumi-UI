import * as React from "react"

import { HighlightPicker } from "@kumi/ui/highlight-picker"
import { Badge } from "@kumi/ui/badge"

const MARK_STAGES = ["sky", "emerald", "amber", ""]

/* Living preview: a calm autoplay of the primary state change (the
   mark cycles across the cited clause). It pauses on hover/focus,
   hands over permanently on the first interaction, and stays static
   under prefers-reduced-motion. */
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

export default function HighlightPickerDemo() {
  const [mark, setMark] = React.useState("sky")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % MARK_STAGES.length
    setMark(MARK_STAGES[stageRef.current])
  })
  return (
    <div {...loop} className="grid w-full max-w-md gap-3">
      <HighlightPicker
        label="Clause highlight"
        value={mark}
        onValueChange={setMark}
        text="The run finished, but the cited clause still needs a second look."
        highlightText="cited clause"
      />
      <p aria-live="polite" className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Mark <Badge variant="secondary" className="font-dotmatrix">{mark || "none"}</Badge>
      </p>
    </div>
  )
}
