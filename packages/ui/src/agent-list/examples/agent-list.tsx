import * as React from "react"
import { useReducedMotion } from "motion/react"

import { Button } from "@kumi/ui/button"
import { AgentList, type AgentListItem } from "@kumi/ui/agent-list"

const AGENTS: AgentListItem[] = [
  { id: "atlas", name: "Atlas", role: "Indexer", model: "ATLAS-2", task: "Indexing workspace sources", status: "running" },
  { id: "beacon", name: "Beacon", role: "Reviewer", model: "BEACON-1", task: "Waiting for the next run", status: "idle" },
  { id: "cygnus", name: "Cygnus", role: "Builder", model: "CYG-3", task: "Implementing the settings consolidation", status: "paused" },
  { id: "delta", name: "Delta", role: "Monitor", model: "DELTA-1", task: "Sweep complete — 14 checks passed", status: "complete" },
]

/* Calm autoplay: cycles the selected row every 2.6s, pauses on hover/focus and
   hands over for good once the user clicks or keys. Reduced motion stays static. */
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

export default function AgentListExample() {
  const [selectedId, setSelectedId] = React.useState("atlas")
  const [onlyActive, setOnlyActive] = React.useState(false)
  const visible = onlyActive ? AGENTS.filter((agent) => agent.status === "running") : AGENTS
  const selected = AGENTS.find((agent) => agent.id === selectedId)
  const living = useLivingDemo(() => {
    const index = visible.findIndex((agent) => agent.id === selectedId)
    const next = visible[(index + 1) % Math.max(visible.length, 1)]
    if (next) setSelectedId(next.id)
  })

  return (
    <div
      {...living}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Agent list filter">
        <Button
          type="button"
          size="sm"
          variant={onlyActive ? "secondary" : "default"}
          aria-pressed={!onlyActive}
          className="min-h-9 sm:min-h-7"
          onClick={() => setOnlyActive(false)}
        >
          All agents
        </Button>
        <Button
          type="button"
          size="sm"
          variant={onlyActive ? "default" : "secondary"}
          aria-pressed={onlyActive}
          className="min-h-9 sm:min-h-7"
          onClick={() => setOnlyActive(true)}
        >
          Running only
        </Button>
      </div>
      <AgentList
        title="Agents"
        agents={visible}
        selectedId={selectedId}
        onSelect={(agent) => setSelectedId(agent.id)}
        emptyLabel="No running agents"
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Selected / {selected?.name ?? "none"}
      </p>
    </div>
  )
}
