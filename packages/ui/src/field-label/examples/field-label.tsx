import * as React from "react"

import { Input } from "@kumi/ui/input"

import { FieldLabel } from "@kumi/ui/field-label"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

const MODES = ["required", "optional", "plain"] as const
type Mode = (typeof MODES)[number]

export function FieldLabelExample() {
  const [stage, setStage] = React.useState(0)
  const [value, setValue] = React.useState("")
  const mode: Mode = MODES[stage % MODES.length]
  const loop = useLivingLoop(() => setStage((current) => (current + 1) % MODES.length))

  return (
    <div {...loop} className="grid w-full max-w-sm gap-3">
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="field-label-name" required={mode === "required"} optional={mode === "optional"}>
          Full name
        </FieldLabel>
        <Input
          id="field-label-name"
          value={value}
          aria-required={mode === "required" || undefined}
          placeholder="Ada Lovelace"
          onChange={(event) => setValue(event.target.value)}
        />
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          linked via htmlFor · {mode} · {value.length} chars typed
        </p>
      </div>
    </div>
  )
}

export default FieldLabelExample
