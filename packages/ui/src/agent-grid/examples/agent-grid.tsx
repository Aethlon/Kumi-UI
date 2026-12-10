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

export default function AgentGridExample() {
  const [selectedId, setSelectedId] = React.useState("atlas")
  const [columnsIndex, setColumnsIndex] = React.useState(1)
  const columns = COLUMNS[columnsIndex % COLUMNS.length]

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <AgentGrid
        title="Fleet"
        agents={AGENTS}
        columns={columns}
        selectedId={selectedId}
        onSelect={(agent) => setSelectedId(agent.id)}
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
