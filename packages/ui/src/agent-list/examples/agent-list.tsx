import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AgentList, type AgentListItem } from "@kumi/ui/agent-list"

const AGENTS: AgentListItem[] = [
  { id: "atlas", name: "Atlas", role: "Indexer", model: "ATLAS-2", task: "Indexing workspace sources", status: "running" },
  { id: "beacon", name: "Beacon", role: "Reviewer", model: "BEACON-1", task: "Waiting for the next run", status: "idle" },
  { id: "cygnus", name: "Cygnus", role: "Builder", model: "CYG-3", task: "Implementing the settings consolidation", status: "paused" },
  { id: "delta", name: "Delta", role: "Monitor", model: "DELTA-1", task: "Sweep complete — 14 checks passed", status: "complete" },
]

export default function AgentListExample() {
  const [selectedId, setSelectedId] = React.useState("atlas")
  const [onlyActive, setOnlyActive] = React.useState(false)
  const visible = onlyActive ? AGENTS.filter((agent) => agent.status === "running") : AGENTS
  const selected = AGENTS.find((agent) => agent.id === selectedId)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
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
