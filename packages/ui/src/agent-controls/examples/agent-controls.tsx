import * as React from "react"

import { AgentControls, type AgentControlsStatus } from "@kumi/ui/agent-controls"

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
    onKeyDown: () => setHandedOver(true),
  }
}

export default function AgentControlsDemo() {
  const [status, setStatus] = React.useState<AgentControlsStatus>("running")
  const [last, setLast] = React.useState("none")
  const loop = useLivingLoop(() =>
    setStatus((current) => (current === "running" ? "paused" : "running")),
  )

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <AgentControls
        agentName="Researcher"
        status={status}
        stepLabel="STEP 12 / 40"
        elapsed="03:42"
        onStatusChange={(next) => {
          setStatus(next)
          setLast(next)
        }}
        onRestart={() => setLast("restart")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        STATUS / {status.toUpperCase()} · LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
