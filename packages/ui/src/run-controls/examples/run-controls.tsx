import * as React from "react"

import { RunControls } from "@kumi/ui/run-controls"

/* Living preview: drives the real controls on a calm cadence so the state
   pill and the stop/resume swap are visible without a click. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
export default function RunControlsDemo() {
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(0)
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => {
      const root = rootRef.current
      if (!root) return
      stepRef.current += 1
      if (stepRef.current % 2 === 1) {
        root.querySelector<HTMLButtonElement>('[data-action="stop"], [data-action="resume"]')?.click()
      } else {
        const nextMode = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-mode]")).find(
          (button) => button.getAttribute("aria-pressed") === "false",
        )
        nextMode?.click()
      }
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion])

  return (
    <div
      ref={rootRef}
      data-autoplay={handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on"}
      className="w-full max-w-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
    >
      <RunControls initialState="running" initialMode="act" />
    </div>
  )
}
