import * as React from "react"

import { TimeField } from "@kumi/ui/time-field"

const STAGES = ["09:30", "12:15", "18:45", "07:05"]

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

export default function TimeFieldDemo() {
  const [value, setValue] = React.useState(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current])
  })
  const minutes = value ? Number(value.split(":")[0]) * 60 + Number(value.split(":")[1]) : null
  return (
    <div {...loop} className="grid w-full max-w-sm gap-6">
      <div className="grid gap-2">
        <TimeField label="Start time" hint="Local time for the event." value={value} onValueChange={setValue} />
        <p className="flex items-center gap-2 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          <span aria-hidden className="size-1.5 rounded-full bg-brand" />
          {value || "—"} · {minutes === null ? "—" : minutes + " MIN AFTER MIDNIGHT"}
        </p>
      </div>
      <TimeField label="Doors open" defaultValue="07:00" min="08:00" error="Choose a time on or after 08:00." />
      <TimeField label="Locked time" defaultValue="17:00" disabled />
    </div>
  )
}
