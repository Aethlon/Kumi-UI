import * as React from "react"

import { TimezoneSelect } from "@kumi/ui/timezone-select"

const STAGES = ["Asia/Kolkata", "America/New_York", "Europe/London", "Asia/Tokyo"]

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

export default function TimezoneSelectExample() {
  const [value, setValue] = React.useState<string | null>(STAGES[0])
  const [second, setSecond] = React.useState<string | null>(null)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-sm gap-5">
      <TimezoneSelect
        label="Scheduling timezone"
        value={value}
        onValueChange={setValue}
      />
      <TimezoneSelect
        label="Secondary timezone"
        placeholder="Pick one"
        value={second}
        onValueChange={setSecond}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        PRIMARY / {(value ?? "NONE").toUpperCase()} · SECOND / {(second ?? "NONE").toUpperCase()}
      </p>
    </div>
  )
}
