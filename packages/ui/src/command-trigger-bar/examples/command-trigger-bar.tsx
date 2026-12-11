import * as React from "react"

import { CommandTriggerBar } from "@kumi/ui/command-trigger-bar"

const PLACEHOLDERS = ["Search or run a command", "Deploy relay", "Inspect telemetry"]

/* Living preview: a calm autoplay that rotates the bar's placeholder. It pauses
   on hover/focus, hands over permanently on the first user interaction (opening
   the palette), and stays static under prefers-reduced-motion. */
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

export default function CommandTriggerBarDemo() {
  const [count, setCount] = React.useState(0)
  const [step, setStep] = React.useState(0)
  const loop = useLivingLoop(() => setStep((value) => (value + 1) % PLACEHOLDERS.length))

  return (
    <div {...loop} className="flex w-full flex-col gap-3">
      <CommandTriggerBar
        placeholder={PLACEHOLDERS[step]}
        badge="beta"
        onOpen={() => setCount((value) => value + 1)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        OPENED / {count}×
      </p>
    </div>
  )
}
