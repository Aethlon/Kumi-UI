import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AgentGrid, type AgentGridItem } from "@kumi/ui/agent-grid"

const AGENTS: AgentGridItem[] = [
  { id: "atlas", name: "Atlas", role: "Indexer", model: "ATLAS-2", status: "running" },
  { id: "beacon", name: "Beacon", role: "Reviewer", model: "BEACON-1", status: "online" },
  { id: "cygnus", name: "Cygnus", role: "Builder", model: "CYG-3", status: "idle" },
  { id: "delta", name: "Delta", role: "Monitor", model: "DELTA-1", status: "complete" },
  { id: "ember", name: "Ember", role: "Repair", model: "EMB-1", status: "error" },
  { id: "fjord", name: "Fjord", role: "Planner", model: "FJD-2", status: "paused" },
]

const COLUMNS = ["2", "3", "4"] as const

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

export default function AgentGridExample() {
  const { tick, reduced, holdProps } = useCalmLoop(AGENTS.length)
  const [picked, setPicked] = React.useState<string | null>(null)
  const [columnsIndex, setColumnsIndex] = React.useState(1)
  const columns = COLUMNS[columnsIndex % COLUMNS.length]
  const selectedId = picked ?? AGENTS[reduced ? 0 : tick % AGENTS.length].id

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" {...holdProps}>
      <AgentGrid
        title="Fleet"
        agents={AGENTS}
        columns={columns}
        selectedId={selectedId}
        onSelect={(agent) => setPicked(agent.id)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-9 sm:min-h-7"
          onClick={() => setColumnsIndex((current) => (current + 1) % COLUMNS.length)}
        >
          Cycle columns
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          {columns} cols / selected {selectedId}
        </span>
      </div>
    </div>
  )
}
