import * as React from "react"

import { Label } from "@kumi/ui/label"
import { Textarea } from "@kumi/ui/textarea"
import { useDemoValues } from "@kumi/ui/playground"

type TextareaValues = {
  disabled: boolean
  invalid: boolean
  placeholder: string
}

const STAGES = [
  "Log observations for the relay operator.",
  "Watch held; telemetry nominal through the window.",
  "Handoff note queued for the next operator.",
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

export default function TextareaDemo() {
  const v = useDemoValues<TextareaValues>("textarea")
  const [value, setValue] = React.useState(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    if (v.disabled) return
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current])
  })
  return (
    <div {...loop} className="grid w-80 max-w-sm gap-2">
      <Label htmlFor="demo-textarea">Operator note</Label>
      <Textarea
        id="demo-textarea"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={v.placeholder}
        disabled={v.disabled}
        aria-invalid={v.invalid || undefined}
        className="min-h-24"
      />
      {v.invalid ? (
        <p className="font-normal text-xs text-muted-foreground">
          A note is required before this relay can close.
        </p>
      ) : (
        <p className="flex items-center gap-2 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          <span
            aria-hidden
            className={`size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none ${value.trim() ? "bg-rx-emerald" : "bg-rx-amber"}`}
          />
          {value.length} CHARACTERS · {value.trim() ? "READY" : "EMPTY"}
        </p>
      )}
    </div>
  )
}
