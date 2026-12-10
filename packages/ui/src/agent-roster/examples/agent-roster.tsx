import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentRoster } from "@kumi/ui/agent-roster"
import { Card } from "@kumi/ui/card"

const AGENTS = [
  { name: "Orchestrator", role: "Task decomposition", status: "running" as const, task: "3 / 5 steps" },
  { name: "Explorer", role: "Repository analysis", status: "complete" as const },
  { name: "Builder", role: "Implementation", status: "busy" as const, task: "settings.tsx" },
  { name: "Reviewer", role: "Validation", status: "idle" as const },
]

/* Calm autoplay: walks the selection down the roster every 2.6s, pauses on
   hover/focus and hands over for good once the user picks a row. Reduced
   motion stays static. */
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

export default function AgentRosterDemo() {
  const [selected, setSelected] = React.useState("Orchestrator")
  const living = useLivingDemo(() =>
    setSelected((current) => {
      const index = AGENTS.findIndex((agent) => agent.name === current)
      return AGENTS[(index + 1) % AGENTS.length].name
    }),
  )

  return (
    <div {...living} className="flex w-full max-w-md flex-col gap-3">
      <Card size="sm" className="w-full p-2">
        <AgentRoster
          agents={AGENTS}
          selectedName={selected}
          showFilter
          onSelect={(agent) => setSelected(agent.name)}
        />
      </Card>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Selected · {selected}
      </p>
    </div>
  )
}
