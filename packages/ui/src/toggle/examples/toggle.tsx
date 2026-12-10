import { useEffect, useRef, useState } from "react"

import { Toggle } from "@kumi/ui/toggle"
import { useDemoValues } from "@kumi/ui/playground"

type ToggleValues = {
  variant: "default" | "outline"
  size: "default" | "sm" | "lg"
  pressed: boolean
  disabled: boolean
}

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = useState(false)
  const [handedOver, setHandedOver] = useState(false)
  const stepRef = useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  useEffect(() => {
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

export default function ToggleDemo() {
  const v = useDemoValues<ToggleValues>("toggle")
  const [pressed, setPressed] = useState(v.pressed)

  useEffect(() => {
    setPressed(v.pressed)
  }, [v.pressed])

  const loop = useLivingLoop(() => setPressed((value) => !value))

  return (
    <div {...loop} className="flex flex-wrap items-center gap-3">
      <Toggle
        variant={v.variant}
        size={v.size}
        pressed={pressed}
        onPressedChange={(next) => setPressed(next)}
        disabled={v.disabled}
      >
        Pin
      </Toggle>
      <span
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {pressed ? "PRESSED" : "UNPRESSED"}
      </span>
    </div>
  )
}
