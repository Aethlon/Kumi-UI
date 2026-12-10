import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentMenu } from "@kumi/ui/agent-menu"
import { AgentProfile } from "@kumi/ui/agent-profile"

const STATUS_CYCLE = ["running", "done", "paused", "failed", "idle"] as const

/* Calm autoplay: advances the run status every 2.6s, pauses on hover/focus and
   hands over for good once the user acts. Reduced motion stays static. */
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

export default function AgentProfileDemo() {
  const [last, setLast] = React.useState("none")
  const [statusIndex, setStatusIndex] = React.useState(0)
  const status = STATUS_CYCLE[statusIndex]
  const living = useLivingDemo(() => setStatusIndex((current) => (current + 1) % STATUS_CYCLE.length))

  return (
    <div {...living} className="flex w-full max-w-md flex-col gap-3">
      <AgentProfile
        name="Researcher"
        role="Web research"
        idLabel="#A013F"
        description="Reads sources, cites claims and hands drafts back for review."
        status={status}
        meta={[
          { label: "Model", value: "spark-4" },
          { label: "Steps", value: "12 / 40" },
          { label: "Tool calls", value: "38" },
          { label: "Spend", value: "$0.42" },
        ]}
        actions={<AgentMenu agentName="Researcher" status={status} iconOnly onSelect={(id) => setLast(id)} />}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()} · STATUS / {status.toUpperCase()}
      </p>
    </div>
  )
}
