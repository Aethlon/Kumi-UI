import * as React from "react"

import { MagneticButton } from "@kumi/ui/magnetic-button"

/* A gentle deterministic orbit: each step nudges a synthetic pointer a few
   pixels off the button centre so the magnet pull plays itself. */
const ORBIT = [
  { x: 14, y: 6 },
  { x: 0, y: 14 },
  { x: -14, y: 6 },
  { x: -10, y: -10 },
  { x: 10, y: -10 },
]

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
    onPointerMove: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function MagneticButtonDemo() {
  const [phase, setPhase] = React.useState(0)
  const [clicks, setClicks] = React.useState(0)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const loop = useLivingLoop(() => setPhase((current) => (current + 1) % ORBIT.length))
  const loopActive = loop["data-autoplay"] === "on"

  React.useEffect(() => {
    if (!loopActive) return
    const node = stageRef.current?.querySelector<HTMLElement>('[data-slot="magnetic-button"]')
    if (!node) return
    const rect = node.getBoundingClientRect()
    const offset = ORBIT[phase]
    node.dispatchEvent(
      new MouseEvent("mousemove", {
        bubbles: true,
        clientX: rect.left + rect.width / 2 + offset.x,
        clientY: rect.top + rect.height / 2 + offset.y,
      }),
    )
  }, [phase, loopActive])

  return (
    <div {...loop} className="grid justify-items-start gap-3 p-4">
      <div ref={stageRef}>
        <MagneticButton
          label="Deploy to grid"
          onClick={() => setClicks((value) => value + 1)}
        />
      </div>
      <p className="text-sm font-normal text-muted-foreground">
        Move the pointer near the button to feel the pull. The magnet is disabled for touch and
        reduced motion, where the button stays a plain, fully usable control.
      </p>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Deploys {String(clicks).padStart(2, "0")} / orbit {phase + 1}
      </p>
    </div>
  )
}
