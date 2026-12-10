import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentMenu } from "@kumi/ui/agent-menu"

const STATUS_CYCLE = ["running", "paused", "failed", "idle"] as const

/* Calm autoplay: advances the run status every 2.6s, pauses on hover/focus and
   hands over for good once the user opens the menu or acts. Reduced motion
   stays static. */
function useLivingDemo(tick: () => void, intervalMs = 2600) {
  const reduceMotion = useReducedMotion()
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver, intervalMs])

  return {
    "data-living": reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function AgentMenuDemo() {
  const [last, setLast] = React.useState("none")
  const [statusIndex, setStatusIndex] = React.useState(0)
  const status = STATUS_CYCLE[statusIndex]
  const living = useLivingDemo(() => setStatusIndex((current) => (current + 1) % STATUS_CYCLE.length))

  return (
    <div {...living} className="flex flex-col gap-3">
      <AgentMenu
        agentName="Researcher"
        status={status}
        onSelect={(id) => {
          setLast(id)
          if (id === "pause") setStatusIndex(STATUS_CYCLE.indexOf("paused"))
          if (id === "resume") setStatusIndex(STATUS_CYCLE.indexOf("running"))
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()} · {status.toUpperCase()}
      </p>
    </div>
  )
}
