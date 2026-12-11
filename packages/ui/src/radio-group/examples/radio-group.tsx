import * as React from "react"

import { Label } from "@kumi/ui/label"
import { RadioGroup, RadioGroupItem } from "@kumi/ui/radio-group"

const STAGES = ["primary", "mirror", "archive"]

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

export default function RadioGroupDemo() {
  const [channel, setChannel] = React.useState(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setChannel(STAGES[stageRef.current])
  })

  return (
    <div {...loop}>
      <RadioGroup value={channel} onValueChange={(value) => setChannel(String(value))}>
        <div className="flex min-h-11 items-center gap-3 sm:min-h-9 pointer-coarse:min-h-11">
          <RadioGroupItem value="primary" id="demo-radio-primary" />
          <Label htmlFor="demo-radio-primary" className="font-normal">
            Primary channel
          </Label>
        </div>
        <div className="flex min-h-11 items-center gap-3 sm:min-h-9 pointer-coarse:min-h-11">
          <RadioGroupItem value="mirror" id="demo-radio-mirror" />
          <Label htmlFor="demo-radio-mirror" className="font-normal">
            Mirror channel
          </Label>
        </div>
        <div className="flex min-h-11 items-center gap-3 sm:min-h-9 pointer-coarse:min-h-11">
          <RadioGroupItem value="archive" id="demo-radio-archive" />
          <Label htmlFor="demo-radio-archive" className="font-normal">
            Archive channel
          </Label>
        </div>
        <p aria-live="polite" className="pt-2 font-dotmatrix text-xs text-muted-foreground">
          SELECTED / {channel.toUpperCase()}
        </p>
      </RadioGroup>
    </div>
  )
}
