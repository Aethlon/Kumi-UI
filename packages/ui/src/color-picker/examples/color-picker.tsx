import * as React from "react"

import { ColorPicker } from "@kumi/ui/color-picker"
import { Field } from "@kumi/ui/field"

const STAGES: string[] = ["#2dd4bf", "#38bdf8", "#fb7185", "#a3e635"]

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

export default function ColorPickerDemo() {
  const [color, setColor] = React.useState(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setColor(STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="grid gap-3">
      <Field label="Accent color">
        <ColorPicker value={color} onValueChange={setColor} />
      </Field>
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        SELECTED / {color.toUpperCase()}
      </p>
    </div>
  )
}
