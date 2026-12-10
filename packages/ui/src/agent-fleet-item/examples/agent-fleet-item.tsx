import * as React from "react"

import { AgentFleetItem, type AgentFleetItemData } from "@kumi/ui/agent-fleet-item"

const FLEET: AgentFleetItemData[] = [
  { name: "Researcher", role: "gpu-07", status: "running", host: "gpu-07", version: "v1.4.2", uptime: "06:12:44", load: 72 },
  { name: "Scribe", role: "Drafting", status: "paused", host: "cpu-12", version: "v1.4.2", uptime: "02:03:10", load: 8 },
  { name: "Scout", role: "Monitoring", status: "waiting", host: "cpu-04", version: "v1.3.9", uptime: "11:48:02", load: 91 },
]

/* Calm autoplay: advance the primary state every 2.6s, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useCalmLoop(steps: number, intervalMs = 2600) {
  const [tick, setTick] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (held || paused || reduced || steps < 2) return
    const timer = window.setInterval(() => setTick((value) => (value + 1) % steps), intervalMs)
    return () => window.clearInterval(timer)
  }, [held, paused, reduced, steps, intervalMs])

  return {
    tick,
    reduced,
    holdProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setHeld(true),
      onKeyDownCapture: () => setHeld(true),
    },
  }
}

export default function AgentFleetItemDemo() {
  const { tick, reduced, holdProps } = useCalmLoop(FLEET.length)
  const [picked, setPicked] = React.useState<string | null>(null)
  const selected = picked ?? FLEET[reduced ? 0 : tick % FLEET.length].name

  return (
    <div className="flex w-full max-w-md flex-col gap-3" {...holdProps}>
      <ul className="grid gap-1" aria-label="Agent fleet">
        {FLEET.map((agent) => (
          <AgentFleetItem
            key={agent.name}
            agent={agent}
            selected={selected === agent.name}
            onSelect={(next) => setPicked(next.name)}
          />
        ))}
      </ul>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {selected.toUpperCase()}
      </p>
    </div>
  )
}
