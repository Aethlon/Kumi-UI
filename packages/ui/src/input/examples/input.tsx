import * as React from "react"

import { Input } from "@kumi/ui/input"
import { Label } from "@kumi/ui/label"
import { useDemoValues } from "@kumi/ui/playground"

type InputValues = {
  disabled: boolean
  invalid: boolean
  placeholder: string
}

const CALLSIGN_STAGES = ["", "KX-42", "NOVA-7", "VX-09"]

/* Living preview: a calm autoplay of the primary state change (the
   callsign value cycles). It pauses on hover/focus, hands over
   permanently on the first user interaction, and stays static under
   prefers-reduced-motion. Playground controls stay below the stage. */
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

export default function InputDemo() {
  const v = useDemoValues<InputValues>("input")
  const [callsign, setCallsign] = React.useState(CALLSIGN_STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % CALLSIGN_STAGES.length
    setCallsign(CALLSIGN_STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-80 max-w-sm gap-2">
      <Label htmlFor="demo-input">Callsign</Label>
      <Input
        id="demo-input"
        value={callsign}
        placeholder={v.placeholder}
        disabled={v.disabled}
        aria-invalid={v.invalid || undefined}
        aria-describedby="demo-input-hint"
        onChange={(event) => setCallsign(event.target.value)}
      />
      <p id="demo-input-hint" className="font-normal text-xs text-muted-foreground">
        {v.invalid
          ? "Check the callsign format and try again."
          : "Filled matte surface, brand caret, no border box."}
      </p>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"callsign=" + (callsign || "-")}
      </p>
    </div>
  )
}
