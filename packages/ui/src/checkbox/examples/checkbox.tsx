import * as React from "react"

import { Checkbox } from "@kumi/ui/checkbox"
import { Label } from "@kumi/ui/label"
import { useDemoValues } from "@kumi/ui/playground"

type CheckboxValues = { checked: boolean; disabled: boolean }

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

export default function CheckboxDemo() {
  const v = useDemoValues<CheckboxValues>("checkbox")
  const [checked, setChecked] = React.useState(v.checked)

  React.useEffect(() => {
    setChecked(v.checked)
  }, [v.checked])

  const loop = useLivingLoop(() => {
    setChecked((prev) => !prev)
  })

  return (
    <div {...loop} className="grid gap-2">
      <div className="flex items-center gap-3">
        <Checkbox
          id="demo-checkbox"
          checked={checked}
          onCheckedChange={(value) => setChecked(value === true)}
          disabled={v.disabled}
        />
        <Label htmlFor="demo-checkbox" className="font-normal">
          Enable telemetry
        </Label>
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        TELEMETRY / {v.disabled ? "DISABLED" : checked ? "ON" : "OFF"}
      </p>
    </div>
  )
}
