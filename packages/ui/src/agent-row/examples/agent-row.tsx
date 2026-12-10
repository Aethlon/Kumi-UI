import * as React from "react"

import { Button } from "@kumi/ui/button"
import { AgentRow, type AgentRowStatus } from "@kumi/ui/agent-row"

const AGENTS: { name: string; role: string; model: string; task: string; meta: string; status: AgentRowStatus }[] = [
  { name: "Atlas", role: "Indexer", model: "ATLAS-2", task: "Indexing workspace sources", meta: "RUN #A013F", status: "running" },
  { name: "Beacon", role: "Reviewer", model: "BEACON-1", task: "Waiting for the next run", meta: "QUEUE 03", status: "idle" },
  { name: "Cygnus", role: "Builder", model: "CYG-3", task: "Implementing the settings consolidation", meta: "RUN #A0141", status: "paused" },
]

export default function AgentRowExample() {
  const [selected, setSelected] = React.useState("Atlas")
  const [promoted, setPromoted] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-lg flex-col gap-2">
      {AGENTS.map((agent) => (
        <AgentRow
          key={agent.name}
          name={agent.name}
          role={agent.role}
          model={agent.model}
          task={agent.task}
          meta={agent.meta}
          status={agent.status}
          selected={selected === agent.name}
          onSelect={() => setSelected(agent.name)}
          actions={
            <Button
              type="button"
              size="xs"
              variant="secondary"
              className="min-h-9 sm:min-h-6"
              aria-label={`Pin ${agent.name}`}
              aria-pressed={promoted === agent.name}
              onClick={() => setPromoted((current) => (current === agent.name ? null : agent.name))}
            >
              Pin
            </Button>
          }
        />
      ))}
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Selected / {selected}
        {promoted ? ` · pinned ${promoted}` : ""}
      </p>
    </div>
  )
}
