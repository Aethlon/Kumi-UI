import * as React from "react"

import { Label } from "@kumi/ui/label"
import {
  NativeSelect,
  NativeSelectOption,
} from "@kumi/ui/native-select"

const STAGES = ["0420", "013f", "b77c"]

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

export default function NativeSelectDemo() {
  const [value, setValue] = React.useState(STAGES[0] as string)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current] as string)
  })

  return (
    <div {...loop} className="grid max-w-sm gap-2">
      <Label htmlFor="demo-native">Relay channel</Label>
      <NativeSelect id="demo-native" value={value} onChange={(event) => setValue(event.target.value)}>
        <NativeSelectOption value="0420">RELAY-0420</NativeSelectOption>
        <NativeSelectOption value="013f">RELAY-013F</NativeSelectOption>
        <NativeSelectOption value="b77c">RELAY-B77C</NativeSelectOption>
      </NativeSelect>
      <p
        key={value}
        aria-live="polite"
        className="s02-pop-in w-fit font-dotmatrix text-xs text-muted-foreground"
        style={{ animationDuration: "200ms" }}
      >
        CHANNEL / {value.toUpperCase()}
      </p>
    </div>
  )
}
