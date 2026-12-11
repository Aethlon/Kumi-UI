import * as React from "react"

import { TimePicker } from "@kumi/ui/time-picker"

const STAGES = ["08:41", "09:00", "12:30", "18:30"]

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

export default function TimePickerDemo() {
  const [value, setValue] = React.useState(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-col items-start gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-micro">Start time</span>
          <TimePicker value={value} onValueChange={setValue} />
        </div>
        <p className="flex items-center gap-2 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          <span aria-hidden className="size-1.5 rounded-full bg-brand" />
          SELECTED / {value}
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          Hour and minute selects with quick presets — the value only
          commits when you press Select.
        </p>
      </div>
    </div>
  )
}
